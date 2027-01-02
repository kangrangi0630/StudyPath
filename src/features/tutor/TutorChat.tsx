import type React from 'react';
import { lessonHint } from '@exam-content/lessons/hint';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { MathText } from '@/components/MathText';
import { type ReportTarget, ReportSheet } from '@/components/ReportSheet';
import { useQuestionPool, useStudyLanguage } from '@/features/study/api';
import { AiConsentBody, useAiConsent } from '@/features/ai/consent';
import { askTutor, type TutorMessage, type TutorMode, TutorError } from '@/features/tutor/api';
import { loadThread, saveThread } from '@/features/tutor/threads';
import { recordHint } from '@/features/tutor/hintUse';
import { track } from '@/lib/analytics';
import { captureError } from '@/lib/monitoring';
import { examName } from '@/lib/examNames';
import { misconceptionName } from '@/lib/misconceptionNames';
import { Text, TextInput } from '@/components/Text';

// 학생이 자주 묻는 후속 질문 (눌러서 바로 보내기)
const QUICK_REPLIES = {
  hint: ['tutor.quick.whatAsked', 'tutor.quick.whereStart'],
  explain: [
    'tutor.quick.whyWrong',
    'tutor.quick.simpler',
    'tutor.quick.example',
    'tutor.quick.summary',
  ],
  concept: ['tutor.quick.conceptExample', 'tutor.quick.commonMistakes', 'tutor.quick.trick'],
  chat: ['tutor.quick.simpler', 'tutor.quick.example', 'tutor.quick.quiz'],
} as const;

/** 공부 대화를 시작하는 질문 (튜터 탭에서도 쓴다) */
export const CHAT_STARTERS = [
  'tutor.starter.today',
  'tutor.starter.pattern',
  'tutor.starter.speed',
  'tutor.starter.grammar',
] as const;

const FIRST_TUTOR_KEY = 'analytics.firstTutorMessage';

type Failure = { code: string; limit?: number; fallback?: boolean };

export type TutorChatProps = {
  mode: TutorMode;
  questionId?: string;
  skillId?: string;
  initialHintLevel?: number;
  /** 공부 대화를 이 말로 바로 시작한다 */
  firstMessage?: string;
  /** 이 기기에 남은 지난 대화를 이어 간다 */
  resumeSessionId?: string;
  onClose: () => void;
  /** iPad 문제 화면 오른쪽에 붙일 때 (안전 영역은 바깥이 처리) */
  embedded?: boolean;
};

/** 튜터 대화 (모달 화면과 iPad 분할 패널 공용). 동의를 먼저 받고, 이어 갈 대화가 있으면 불러온다 */
export function TutorChat(props: TutorChatProps) {
  const { t } = useTranslation();
  const consent = useAiConsent();
  const { resumeSessionId } = props;
  const [past, setPast] = useState<TutorMessage[] | null>(resumeSessionId ? null : []);

  useEffect(() => {
    if (!resumeSessionId) return;
    let live = true;
    void loadThread(resumeSessionId).then((messages) => {
      if (live) setPast(messages);
    });
    return () => {
      live = false;
    };
  }, [resumeSessionId]);

  if (consent.granted && past) return <Conversation {...props} past={past} />;
  return (
    <SafeAreaView
      edges={props.embedded ? [] : ['top', 'bottom']}
      className="flex-1 bg-white dark:bg-neutral-950"
    >
      <View className="flex-row items-center border-b border-neutral-200 px-4 pb-2 dark:border-neutral-800">
        <Text
          accessibilityRole="header"
          className="flex-1 text-lg font-bold text-neutral-900 dark:text-white"
        >
          {t(consent.granted || consent.isLoading ? 'ai.tutorName' : 'aiConsent.title')}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={props.onClose}
          className="min-h-touch min-w-touch items-center justify-center"
        >
          <Text className="text-base font-semibold text-brand dark:text-neutral-100">
            {t('common.close')}
          </Text>
        </Pressable>
      </View>
      {consent.granted || consent.isLoading ? null : (
        <ScrollView contentContainerClassName="p-5">
          <AiConsentBody onLater={props.onClose} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

function Conversation({
  mode,
  questionId,
  skillId,
  initialHintLevel,
  onClose,
  embedded,
  firstMessage,
  resumeSessionId,
  past,
}: TutorChatProps & { past: TutorMessage[] }) {
  const params = { questionId, skillId };
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const studyLanguage = useStudyLanguage();
  const pool = useQuestionPool();
  const question = pool.data?.find((q) => q.id === params.questionId);
  const skillName = params.skillId ? examName(params.skillId) : undefined;

  const [language, setLanguage] = useState(studyLanguage);
  const [hintLevel, setHintLevel] = useState(() => Math.min(3, Math.max(1, initialHintLevel ?? 1)));
  // 이어 가는 대화는 새 요청 없이 지난 내용부터 보여 준다
  const starter = past.length
    ? null
    : mode === 'chat'
      ? firstMessage?.trim().slice(0, 2000) || null
      : mode === 'hint'
        ? t('tutor.hintRequest', { level: hintLevel })
        : mode === 'explain'
          ? t('tutor.explainRequest')
          : null;
  const [messages, setMessages] = useState<TutorMessage[]>(() =>
    starter ? [{ role: 'user', content: starter }] : past,
  );
  const [streaming, setStreaming] = useState('');
  const [busy, setBusy] = useState(starter !== null);
  const [failure, setFailure] = useState<Failure | null>(null);
  const [tag, setTag] = useState<{ id: string; label: string } | null>(null);
  const [input, setInput] = useState('');
  const [report, setReport] = useState<ReportTarget | null>(null);
  const sessionId = useRef<string | null>(resumeSessionId ?? null);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const abort = useRef<AbortController | null>(null);

  const request = async (history: TutorMessage[], level: number, lang: string) => {
    abort.current?.abort();
    const controller = new AbortController();
    abort.current = controller;
    let text = '';
    try {
      text = await askTutor(
        {
          mode,
          questionId: params.questionId,
          skillId: params.skillId,
          sessionId: sessionId.current,
          hintLevel: level,
          language: lang,
          messages: history,
        },
        {
          onMeta: (meta) => {
            sessionId.current = meta.session_id;
          },
          onDelta: (delta) => setStreaming((prev) => prev + delta),
          onTag: setTag,
        },
        controller.signal,
      );
      const next: TutorMessage[] = [...history, { role: 'assistant', content: text }];
      setMessages(next);
      if (sessionId.current) void saveThread(sessionId.current, next).catch(() => undefined);
      if (mode === 'hint' && params.questionId) recordHint(params.questionId, level);
      track('tutor_message', { mode });
      if (!(await AsyncStorage.getItem(FIRST_TUTOR_KEY))) {
        await AsyncStorage.setItem(FIRST_TUTOR_KEY, '1');
        track('tutor_first_message', { mode });
      }
    } catch (e) {
      if (controller.signal.aborted) return;
      const code = e instanceof TutorError ? e.code : 'network';
      if (code !== 'network') captureError(e, `tutor:${mode}`);
      // 다른 기기에서 동의를 끈 경우: 다시 확인해 안내 화면으로 돌린다
      if (code === 'ai_consent_required') {
        void queryClient.invalidateQueries({ queryKey: ['ai-consent'] });
      }
      // 힌트는 AI가 안 될 때도 끊기지 않게: 그 스킬 레슨에서 같은 단계의 힌트를 보여 준다
      const basic =
        mode === 'hint' &&
        question &&
        params.questionId &&
        history.at(-1)?.content === t('tutor.hintRequest', { level })
          ? lessonHint(question.skillId, level, lang)
          : null;
      setFailure({
        code,
        limit: e instanceof TutorError ? Number(e.detail.limit) : undefined,
        fallback: basic !== null,
      });
      if (basic && params.questionId) {
        recordHint(params.questionId, level);
        setMessages([...history, { role: 'assistant', content: basic }]);
        return;
      }
      // 실패한 질문은 다시 보낼 수 있게 입력창으로 되돌린다
      const last = history.at(-1);
      if (last?.role === 'user' && (history.length > 1 || mode === 'chat' || !starter)) {
        setMessages(history.slice(0, -1));
        setInput(last.content);
      }
    } finally {
      setStreaming('');
      setBusy(false);
      void queryClient.invalidateQueries({ queryKey: ['usage'] });
      void queryClient.invalidateQueries({ queryKey: ['tutor'] });
      void queryClient.invalidateQueries({ queryKey: ['misconceptions'] });
    }
  };

  // 힌트·해설 모드는 들어오자마자 첫 요청을 보낸다
  const started = useRef(false);
  useEffect(() => {
    if (started.current || !starter) return;
    started.current = true;
    void request(messages, hintLevel, language);
    return () => abort.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const send = (content: string, level = hintLevel) => {
    const trimmed = content.trim();
    if (!trimmed || busy) return;
    const history: TutorMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(history);
    setInput('');
    setFailure(null);
    setBusy(true);
    void request(history, level, language);
  };

  const nextHint = () => {
    const level = Math.min(3, hintLevel + 1);
    setHintLevel(level);
    send(t('tutor.hintRequest', { level }), level);
  };

  const title =
    mode === 'hint'
      ? t('tutor.hintTitle', { level: hintLevel })
      : mode === 'explain'
        ? t('tutor.explainTitle')
        : mode === 'chat'
          ? t('ai.tutorName')
          : t('tutor.conceptTitle', { skill: skillName ?? '' });

  return (
    <SafeAreaView
      edges={embedded ? [] : ['top', 'bottom']}
      className="flex-1 bg-white dark:bg-neutral-950"
    >
      <View className="flex-row items-center gap-2 border-b border-neutral-200 px-4 pb-2 dark:border-neutral-800">
        <Text
          accessibilityRole="header"
          className="flex-1 text-lg font-bold text-neutral-900 dark:text-white"
        >
          {title}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('tutor.switchLanguage')}
          onPress={() => setLanguage((l) => (l === 'en' ? studyLanguage : 'en'))}
          className="min-h-touch justify-center rounded-lg border border-neutral-300 px-3 dark:border-neutral-700"
        >
          <Text className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
            {language === 'en' ? 'EN' : t('tutor.nativeShort')}
          </Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={onClose}
          className="min-h-touch min-w-touch items-center justify-center"
        >
          <Text className="text-base font-semibold text-brand dark:text-neutral-100">
            {t('common.close')}
          </Text>
        </Pressable>
      </View>

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={8}
      >
        <ScrollView
          ref={scroll}
          onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
          contentContainerClassName="gap-3 p-4"
          keyboardShouldPersistTaps="handled"
        >
          {question ? (
            <View className="gap-1 rounded-2xl bg-neutral-50 p-3 dark:bg-neutral-900">
              <Text className="text-xs font-semibold uppercase text-neutral-500 dark:text-neutral-400">
                {t('tutor.aboutQuestion')}
              </Text>
              <MathText text={question.stem} fontSize={15} />
            </View>
          ) : null}
          {(mode === 'concept' || mode === 'chat') && messages.length === 0 ? (
            <Text className="text-base text-neutral-600 dark:text-neutral-400">
              {t(
                resumeSessionId
                  ? 'tutor.threadMissing'
                  : mode === 'chat'
                    ? 'tutor.chatIntro'
                    : 'tutor.conceptIntro',
              )}
            </Text>
          ) : null}

          {messages.map((m, i) =>
            m.role === 'user' ? (
              <View
                key={i}
                className="max-w-[85%] self-end rounded-3xl rounded-tr-md bg-brand px-4 py-3 dark:bg-neutral-600"
              >
                <Text className="text-base text-white">{m.content}</Text>
              </View>
            ) : (
              <View
                key={i}
                // 수식이 있는 답은 WebView라 스스로 너비를 갖지 못한다: 폭을 정해 두지 않으면 세로로 길어진다
                className="w-[92%] gap-1 self-start rounded-3xl rounded-tl-md bg-ai-soft px-4 py-3 dark:bg-violet-950"
              >
                <MathText text={m.content} fontSize={16} />
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    setReport({
                      kind: 'tutor',
                      questionId: params.questionId ?? null,
                      tutorSessionId: sessionId.current,
                      excerpt: m.content,
                    })
                  }
                  className="min-h-touch justify-center self-start"
                >
                  <Text className="text-xs text-neutral-500 underline dark:text-neutral-400">
                    {t('report.action')}
                  </Text>
                </Pressable>
              </View>
            ),
          )}

          {busy ? (
            <View
              accessibilityLiveRegion="polite"
              className="w-[92%] self-start rounded-3xl rounded-tl-md bg-ai-soft px-4 py-3 dark:bg-violet-950"
            >
              <Text className="text-base text-neutral-900 dark:text-neutral-100">
                {streaming || t('tutor.thinking')}
              </Text>
            </View>
          ) : null}

          {tag ? (
            <View className="self-start rounded-full bg-amber-100 px-3 py-1 dark:bg-amber-900">
              <Text className="text-sm text-amber-900 dark:text-amber-100">
                {t('tutor.misconception', { label: misconceptionName(tag.label) })}
              </Text>
            </View>
          ) : null}

          {failure ? <FailureCard failure={failure} /> : null}

          <Text className="text-center text-xs text-neutral-500 dark:text-neutral-400">
            {t('tutor.disclaimer')}
          </Text>
        </ScrollView>

        {mode === 'hint' && hintLevel < 3 && !busy && messages.length > 1 ? (
          <View className="px-4 pb-1">
            <Button
              variant="secondary"
              label={t('tutor.nextHint', { level: hintLevel + 1 })}
              onPress={nextHint}
            />
          </View>
        ) : null}
        {!busy && (messages.length > 1 || mode === 'concept' || mode === 'chat') ? (
          <ScrollView
            horizontal
            className="grow-0"
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerClassName="gap-2 px-3 pb-2"
          >
            {(mode === 'chat' && messages.length === 0 ? CHAT_STARTERS : QUICK_REPLIES[mode]).map(
              (key) => (
                <Pressable
                  key={key}
                  accessibilityRole="button"
                  onPress={() => send(t(key))}
                  className="min-h-touch justify-center rounded-full border border-violet-200 bg-ai-soft px-4 active:opacity-70 dark:border-violet-800 dark:bg-violet-950"
                >
                  <Text className="text-sm font-semibold text-ai dark:text-violet-200">
                    {t(key)}
                  </Text>
                </Pressable>
              ),
            )}
          </ScrollView>
        ) : null}
        <View className="flex-row items-end gap-2 border-t border-neutral-100 p-3 dark:border-neutral-900">
          <TextInput
            accessibilityLabel={t('tutor.inputLabel')}
            placeholder={t('tutor.inputPlaceholder')}
            placeholderTextColor="#9ca3af"
            value={input}
            onChangeText={setInput}
            multiline
            maxLength={2000}
            className="max-h-32 min-h-[48px] flex-1 rounded-3xl bg-neutral-100 px-4 py-3 text-base text-ink dark:bg-neutral-900 dark:text-white"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('tutor.send')}
            accessibilityState={{ disabled: busy || !input.trim() }}
            disabled={busy || !input.trim()}
            onPress={() => send(input)}
            className={`min-h-[48px] min-w-touch items-center justify-center rounded-3xl bg-ai px-5 ${
              busy || !input.trim() ? 'opacity-40' : ''
            }`}
          >
            <Text className="text-base font-semibold text-white">{t('tutor.send')}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
      <ReportSheet target={report} onClose={() => setReport(null)} />
    </SafeAreaView>
  );
}

function FailureCard({ failure }: { failure: Failure }) {
  const { t } = useTranslation();
  const router = useRouter();
  if (failure.code === 'tutor_limit') {
    return (
      <View className="gap-2 rounded-xl bg-amber-50 p-4 dark:bg-amber-950">
        <Text className="text-base font-semibold text-amber-900 dark:text-amber-100">
          {t('limits.tutorTitle')}
        </Text>
        <Text className="text-sm text-amber-900 dark:text-amber-100">
          {t('limits.tutorBody', { limit: failure.limit ?? 10 })}
        </Text>
        <Button label={t('paywall.upgrade')} onPress={() => router.push('/paywall')} />
      </View>
    );
  }
  if (failure.fallback) {
    return (
      <Text className="px-1 text-sm text-neutral-600 dark:text-neutral-400">
        {t('tutor.basicHint')}
      </Text>
    );
  }
  const message =
    failure.code === 'explain_locked'
      ? t('tutor.explainLocked')
      : failure.code === 'refusal'
        ? t('tutor.refusal')
        : t('tutor.unavailable');
  return (
    <View className="rounded-xl bg-red-50 p-4 dark:bg-red-950">
      <Text className="text-sm text-red-800 dark:text-red-200">{message}</Text>
    </View>
  );
}
