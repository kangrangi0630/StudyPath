/**
 * 오개념 태그를 네 가지 원인으로 묶는다. 리포트에서 '왜 틀렸는지'를 한 단계 크게 말할 때 쓴다.
 *
 * - reading: 영어 문장이나 문제가 묻는 것을 잘못 이해했다
 * - slip: 방법은 맞는데 계산·부호에서 틀렸다
 * - concept: 개념이나 그 유형을 푸는 방법을 몰랐다
 * - time: 태그로는 알 수 없다 (풀이 시간으로 판단한다)
 */
export type CauseKind = 'reading' | 'concept' | 'slip' | 'time';

const READING = new Set(
  (
    'reads-one-sentence misreads-axis reverses-relationship misreads-stance contradicts-text ' +
    'common-meaning related-word-trap opposite-of-clues no-clue wrong-tone ' +
    'solves-wrong-quantity stops-early misreads-number context-translation ' +
    // TOEIC·영검
    'wrong-question-word yes-no-answer sound-alike misses-indirect-answer yes-with-wrong-detail ' +
    'misses-function heard-word-trap wrong-speaker superseded-detail literal-reading ' +
    'similar-meaning similar-form word-match-only wrong-item misses-exception wrong-person ' +
    'wrong-paragraph opposite-meaning word-by-word ignores-context misses-reason'
  ).split(' '),
);

const SLIP = new Set(
  'calculation-slip sign-error-moving-terms distribution-error elimination-sign factoring-sign foil-missing-term i-squared-sign'.split(
    ' ',
  ),
);

/** 영어를 못 읽어서인지 식을 못 세워서인지 태그만으로는 가릴 수 없다. 학생에게 물어본다 */
const UNCLEAR = new Set(['wrong-setup']);

/** 태그가 가리키는 원인. 태그만으로 알 수 없으면 null */
export function causeKindOf(misconceptionId: string): CauseKind | null {
  const slug = misconceptionId.slice(misconceptionId.lastIndexOf('.') + 1);
  if (UNCLEAR.has(slug)) return null;
  if (READING.has(slug)) return 'reading';
  if (SLIP.has(slug)) return 'slip';
  return 'concept';
}

/** 테스트용: 목록에 적은 slug가 모두 실제 태그인지 확인한다 */
export const LISTED_CAUSE_SLUGS: readonly string[] = [...READING, ...SLIP, ...UNCLEAR];
