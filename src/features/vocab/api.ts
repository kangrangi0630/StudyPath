/**
 * 단어장. 카드는 기기 SQLite에 캐시해 오프라인에서도 넘겨 볼 수 있고,
 * 오프라인에서 매긴 결과(dirty)는 다음 동기화 때 서버 review_queue로 올린다.
 */
import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as SQLite from 'expo-sqlite';

import { localDate } from '@/domain/dates';
import { type CardGrade, gradeCard } from '@/domain/srs';
import { useAuthStore } from '@/features/auth/store';
import { lemmaCandidates } from '@/domain/vocab';
import { AI_ENABLED } from '@/lib/features';
import { supabase } from '@/lib/supabase';

export type VocabCard = {
  id: number;
  word: string;
  definition: string | null;
  example: string | null;
  context: string | null;
  due_on: string;
  interval_days: number;
  correct_streak: number;
  review_id: number | null;
  dirty: number;
};

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

function db() {
  dbPromise ??= (async () => {
    const database = await SQLite.openDatabaseAsync('studypath.db');
    await database.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS vocab_cards (
        id INTEGER PRIMARY KEY NOT NULL,
        user_id TEXT NOT NULL,
        word TEXT NOT NULL,
        definition TEXT,
        example TEXT,
        context TEXT,
        due_on TEXT NOT NULL,
        interval_days INTEGER NOT NULL DEFAULT 1,
        correct_streak INTEGER NOT NULL DEFAULT 0,
        review_id INTEGER,
        dirty INTEGER NOT NULL DEFAULT 0
      );
      CREATE INDEX IF NOT EXISTS vocab_cards_user_due ON vocab_cards (user_id, due_on);
    `);
    return database;
  })();
  return dbPromise;
}

async function localCards(userId: string): Promise<VocabCard[]> {
  const database = await db();
  return database.getAllAsync<VocabCard>(
    'SELECT * FROM vocab_cards WHERE user_id = ? ORDER BY due_on, word',
    [userId],
  );
}

/** 오프라인에서 매긴 결과를 서버에 올린다 */
async function pushDirty(userId: string) {
  const database = await db();
  const dirty = await database.getAllAsync<VocabCard>(
    'SELECT * FROM vocab_cards WHERE user_id = ? AND dirty = 1',
    [userId],
  );
  for (const card of dirty) {
    if (!card.review_id) continue;
    const { error } = await supabase
      .from('review_queue')
      .update({
        due_on: card.due_on,
        interval_days: card.interval_days,
        correct_streak: card.correct_streak,
        last_reviewed_at: new Date().toISOString(),
      })
      .eq('id', card.review_id);
    if (!error) await database.runAsync('UPDATE vocab_cards SET dirty = 0 WHERE id = ?', [card.id]);
  }
}

/** 서버 → 기기. 실패하면(오프라인) 기기 캐시를 그대로 쓴다 */
export async function syncVocab(userId: string, language: string): Promise<void> {
  await pushDirty(userId);
  const [{ data: cards, error }, { data: reviews }] = await Promise.all([
    supabase.from('vocab_cards').select('id, word, context_sentence').limit(5000),
    supabase
      .from('review_queue')
      .select('id, vocab_card_id, due_on, interval_days, correct_streak')
      .eq('item_type', 'vocab')
      .limit(5000),
  ]);
  if (error || !cards) return;
  const words = cards.map((c) => c.word as string);
  const definitions = new Map<string, { definition: string; example: string | null }>();
  for (let i = 0; i < words.length; i += 200) {
    const { data } = await supabase
      .from('vocab_definitions')
      .select('word, definition, example')
      .eq('language', language)
      .in('word', words.slice(i, i + 200));
    for (const d of data ?? []) {
      definitions.set(d.word as string, {
        definition: d.definition as string,
        example: d.example as string | null,
      });
    }
  }
  const reviewByCard = new Map((reviews ?? []).map((r) => [r.vocab_card_id as number, r]));

  const database = await db();
  const today = localDate();
  await database.withTransactionAsync(async () => {
    const keep = cards.map((c) => c.id as number);
    await database.runAsync(
      `DELETE FROM vocab_cards WHERE user_id = ? AND id NOT IN (${keep.map(() => '?').join(',') || 'NULL'})`,
      [userId, ...keep],
    );
    for (const c of cards) {
      const review = reviewByCard.get(c.id as number);
      const def = definitions.get(c.word as string);
      await database.runAsync(
        `INSERT INTO vocab_cards (id, user_id, word, definition, example, context, due_on, interval_days, correct_streak, review_id, dirty)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
         ON CONFLICT(id) DO UPDATE SET
           word = excluded.word,
           definition = COALESCE(excluded.definition, vocab_cards.definition),
           example = COALESCE(excluded.example, vocab_cards.example),
           context = excluded.context,
           review_id = excluded.review_id,
           due_on = CASE WHEN vocab_cards.dirty = 1 THEN vocab_cards.due_on ELSE excluded.due_on END,
           interval_days = CASE WHEN vocab_cards.dirty = 1 THEN vocab_cards.interval_days ELSE excluded.interval_days END,
           correct_streak = CASE WHEN vocab_cards.dirty = 1 THEN vocab_cards.correct_streak ELSE excluded.correct_streak END`,
        [
          c.id as number,
          userId,
          c.word as string,
          def?.definition ?? null,
          def?.example ?? null,
          (c.context_sentence as string | null) ?? null,
          (review?.due_on as string) ?? today,
          (review?.interval_days as number) ?? 1,
          (review?.correct_streak as number) ?? 0,
          (review?.id as number) ?? null,
        ],
      );
    }
  });
}

export function useVocabCards() {
  const userId = useAuthStore((s) => s.session?.user.id);
  return useQuery({
    queryKey: ['vocab', userId],
    enabled: Boolean(userId),
    networkMode: 'always',
    queryFn: () => localCards(userId!),
  });
}

/** 기기 캐시를 서버와 맞추고 다시 읽는다 */
export function useSyncVocab() {
  const queryClient = useQueryClient();
  const userId = useAuthStore((s) => s.session?.user.id);
  return async (language: string) => {
    if (!userId) return;
    try {
      await syncVocab(userId, language);
    } finally {
      await queryClient.invalidateQueries({ queryKey: ['vocab', userId] });
    }
  };
}

export async function gradeVocabCard(userId: string, card: VocabCard, grade: CardGrade) {
  const next = gradeCard(
    { intervalDays: card.interval_days, correctStreak: card.correct_streak },
    grade,
    localDate(),
  );
  const database = await db();
  await database.runAsync(
    'UPDATE vocab_cards SET due_on = ?, interval_days = ?, correct_streak = ?, dirty = 1 WHERE id = ? AND user_id = ?',
    [next.dueOn, next.intervalDays, next.correctStreak, card.id, userId],
  );
  // 온라인이면 바로 올리고, 아니면 다음 동기화 때
  pushDirty(userId).catch(() => undefined);
}

export type Definition = {
  word: string;
  definition: string;
  example: string | null;
  /** 'curated'면 사람이 쓴 뜻, 아니면 만든 모델 이름 */
  model?: string;
};

/** 저장된 뜻. 지문에 나온 꼴(refined)이 없으면 사전 꼴(refine)로 찾는다 */
async function storedDefinition(word: string, language: string): Promise<Definition | null> {
  const forms = lemmaCandidates(word);
  const { data, error } = await supabase
    .from('vocab_definitions')
    .select('word, definition, example, model')
    .eq('language', language)
    .in('word', forms);
  if (error) throw error;
  const found = (data ?? []) as Definition[];
  for (const form of forms) {
    const hit = found.find((d) => d.word === form);
    if (hit) return hit;
  }
  return null;
}

/** 단어 뜻 (직접 쓴 뜻·서버 공용 캐시 → 없으면 작은 모델로 생성). AI가 꺼져 있고 저장된 뜻이 없으면 null */
export async function defineWord(
  word: string,
  language: string,
  context?: string,
): Promise<Definition | null> {
  const stored = await storedDefinition(word, language);
  if (stored || !AI_ENABLED) return stored;
  const { data, error } = await supabase.functions.invoke<Definition>('define-word', {
    body: { word, language, context },
  });
  if (error || !data) throw error ?? new Error('no definition');
  return data;
}

/** 단어장에 저장 + 오늘부터 복습 */
export async function saveVocab(input: {
  word: string;
  language: string;
  context?: string | null;
  questionId?: string | null;
}) {
  const userId = useAuthStore.getState().session?.user.id;
  if (!userId) throw new Error('not signed in');
  const word = input.word.toLowerCase();
  const { data: existing } = await supabase
    .from('vocab_cards')
    .select('id')
    .eq('word', word)
    .maybeSingle();
  let cardId = existing?.id as number | undefined;
  if (!cardId) {
    const { data, error } = await supabase
      .from('vocab_cards')
      .insert({
        user_id: userId,
        word,
        language: input.language,
        context_sentence: input.context?.slice(0, 500) ?? null,
        question_id: input.questionId ?? null,
      })
      .select('id')
      .single();
    if (error) throw error;
    cardId = data.id as number;
    const { error: reviewError } = await supabase.from('review_queue').insert({
      user_id: userId,
      item_type: 'vocab',
      vocab_card_id: cardId,
      due_on: localDate(),
      interval_days: 1,
      correct_streak: 0,
    });
    if (reviewError) throw reviewError;
  }
  await syncVocab(userId, input.language).catch(() => undefined);
  return cardId;
}

/** 단어 덱의 단어들을 한꺼번에 단어장에 넣고 오늘부터 복습. 이미 있는 단어는 그대로 둔다 */
export async function addDeckWords(words: readonly string[], language: string) {
  const userId = useAuthStore.getState().session?.user.id;
  if (!userId) throw new Error('not signed in');
  const { data, error } = await supabase
    .from('vocab_cards')
    .upsert(
      words.map((word) => ({ user_id: userId, word, language })),
      { onConflict: 'user_id,word', ignoreDuplicates: true },
    )
    .select('id');
  if (error) throw error;
  if (data.length > 0) {
    const { error: reviewError } = await supabase.from('review_queue').upsert(
      data.map((card) => ({
        user_id: userId,
        item_type: 'vocab',
        vocab_card_id: card.id as number,
        due_on: localDate(),
        interval_days: 1,
        correct_streak: 0,
      })),
      { onConflict: 'user_id,vocab_card_id', ignoreDuplicates: true },
    );
    if (reviewError) throw reviewError;
  }
  await syncVocab(userId, language).catch(() => undefined);
}

export async function deleteVocab(cardId: number) {
  const userId = useAuthStore.getState().session?.user.id;
  const { error } = await supabase.from('vocab_cards').delete().eq('id', cardId);
  if (error) throw error;
  const database = await db();
  await database.runAsync('DELETE FROM vocab_cards WHERE id = ? AND user_id = ?', [
    cardId,
    userId ?? '',
  ]);
}

/** 로그아웃·계정 삭제 때 기기 캐시 비우기 */
export async function clearVocabCache() {
  const database = await db();
  await database.runAsync('DELETE FROM vocab_cards');
}
