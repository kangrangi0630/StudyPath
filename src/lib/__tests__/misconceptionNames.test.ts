import { EXAMS } from '@exam-content/index';

import { localMisconception } from '@/lib/misconceptionNames';

const labels = EXAMS.flatMap((exam) =>
  exam.sections.flatMap((s) =>
    s.domains.flatMap((d) => d.skills.flatMap((k) => k.misconceptions.map((m) => m.label))),
  ),
);

describe('자주 걸리는 실수 이름', () => {
  it.each(['ko', 'zh-Hans', 'ja', 'vi'])('%s: 모든 시험에 빠진 번역이 없다', (language) => {
    expect(labels.filter((l) => localMisconception(l, language) === l)).toEqual([]);
  });

  it('영어 화면과 모르는 이름은 원문 그대로', () => {
    expect(localMisconception(labels[0], 'en')).toBe(labels[0]);
    expect(localMisconception('Unknown', 'ko')).toBe('Unknown');
  });
});
