import { getSummary, type SummaryLine } from '@exam-content/lessons';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Icon } from '@/components/Icon';
import { MathText } from '@/components/MathText';
import { colors } from '@/components/theme';
import { examName } from '@/lib/examNames';
import { Text } from '@/components/Text';

/** 나란히 적은 공식은 한 줄에 하나씩(좁은 화면에서 잘리지 않게), 분수는 본문 크기로 그린다 */
const formulaText = (latex: string) =>
  latex
    .split(/,?\s*\\q?quad\s*/)
    .map((part) => `$${part.replaceAll('\\frac', '\\dfrac')}$`)
    .join('\n');

/** 스킬의 외워 둘 규칙과 공식. 스킬이 여럿이면 스킬 이름을 함께 적는다 */
export function SkillSummary({
  skillIds,
  language,
  headings = false,
}: {
  skillIds: readonly string[];
  language: string;
  headings?: boolean;
}) {
  const groups = skillIds
    .map((id) => ({ id, lines: getSummary(id, language) }))
    .filter((g) => g.lines.length > 0);
  if (groups.length === 0) return null;
  const isMath = groups.some((g) => g.lines.some((l) => l.formula));

  // 수식은 웹 화면으로 그리므로, 공식마다 하나씩 띄우지 않고 한 번에 그린다
  if (isMath) {
    const text = groups
      .map(
        (g) =>
          `${headings ? `**${examName(g.id)}**\n` : ''}${g.lines
            .map((l) => (l.formula ? `${formulaText(l.formula)}\n${l.text}` : l.text))
            .join('\n\n')}`,
      )
      .join('\n\n\n');
    return (
      <View className="rounded-3xl bg-neutral-50 p-5 dark:bg-neutral-900">
        <MathText text={text} fontSize={16} />
      </View>
    );
  }
  return (
    <View className="gap-5">
      {groups.map((g) => (
        <View key={g.id} className="gap-3">
          {headings ? (
            <Text
              accessibilityRole="header"
              className="text-base font-bold text-ink dark:text-white"
            >
              {examName(g.id)}
            </Text>
          ) : null}
          {g.lines.map((line) => (
            <Rule key={line.right ?? line.text} line={line} />
          ))}
        </View>
      ))}
    </View>
  );
}

function Rule({ line }: { line: SummaryLine }) {
  return (
    <View className="gap-2 rounded-2xl bg-neutral-50 p-4 dark:bg-neutral-900">
      <Text className="text-base font-semibold leading-6 text-ink dark:text-white">
        {line.text}
      </Text>
      {line.right && line.wrong ? (
        <>
          <Example ok text={line.right} />
          <Example ok={false} text={line.wrong} />
        </>
      ) : line.right ? (
        <Text className="text-base leading-6 text-neutral-700 dark:text-neutral-200">
          {line.right}
        </Text>
      ) : null}
    </View>
  );
}

function Example({ ok, text }: { ok: boolean; text: string }) {
  const { t } = useTranslation();
  return (
    <View
      accessible
      accessibilityLabel={`${t(ok ? 'lesson.rightExample' : 'lesson.wrongExample')}: ${text}`}
      className="flex-row gap-2"
    >
      <View className="pt-1">
        <Icon name={ok ? 'check' : 'cross'} size={16} color={ok ? colors.success : colors.danger} />
      </View>
      <Text className="flex-1 text-base leading-6 text-neutral-700 dark:text-neutral-200">
        {text}
      </Text>
    </View>
  );
}
