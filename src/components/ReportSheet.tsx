import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Button } from '@/components/Button';
import { ChoiceChips } from '@/components/ChoiceChips';
import { Sheet } from '@/components/Sheet';
import { reportContent, type ReportReason } from '@/features/study/api';
import { AI_ENABLED } from '@/lib/features';
import { Text, TextInput } from '@/components/Text';

export type ReportTarget = {
  kind: 'explanation' | 'tutor' | 'definition' | 'question';
  questionId?: string | null;
  tutorSessionId?: string | null;
  excerpt?: string;
};

const REASONS: ReportReason[] = ['incorrect', 'confusing', 'inappropriate', 'other'];

/** AI 답변·해설 신고 */
export function ReportSheet({
  target,
  onClose,
}: {
  target: ReportTarget | null;
  onClose: () => void;
}) {
  const { t } = useTranslation();
  const [reason, setReason] = useState<ReportReason>('incorrect');
  const [details, setDetails] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const close = () => {
    setState('idle');
    setDetails('');
    onClose();
  };

  const send = async () => {
    if (!target) return;
    setState('sending');
    try {
      await reportContent({ ...target, reason, details });
      setState('sent');
    } catch {
      setState('error');
    }
  };

  return (
    <Sheet visible={target !== null} title={t('report.title')} onClose={close}>
      {state === 'sent' ? (
        <>
          <Text className="text-base text-neutral-700 dark:text-neutral-300">
            {t('report.thanks')}
          </Text>
          <Button label={t('common.close')} onPress={close} />
        </>
      ) : (
        <>
          <Text className="text-base text-neutral-700 dark:text-neutral-300">
            {t(AI_ENABLED ? 'report.body' : 'basic.reportBody')}
          </Text>
          <ChoiceChips
            label={t('report.reason')}
            options={REASONS.map((r) => ({ value: r, label: t(`report.reasons.${r}`) }))}
            value={reason}
            onChange={setReason}
          />
          <TextInput
            accessibilityLabel={t('report.details')}
            placeholder={t('report.details')}
            placeholderTextColor="#9ca3af"
            value={details}
            onChangeText={setDetails}
            multiline
            maxLength={1000}
            className="min-h-[96px] rounded-xl border border-neutral-300 p-3 text-base text-neutral-900 dark:border-neutral-700 dark:text-white"
          />
          {state === 'error' ? (
            <Text className="text-sm text-red-600">{t('auth.genericError')}</Text>
          ) : null}
          <Button
            label={t('report.send')}
            onPress={() => void send()}
            loading={state === 'sending'}
          />
        </>
      )}
    </Sheet>
  );
}
