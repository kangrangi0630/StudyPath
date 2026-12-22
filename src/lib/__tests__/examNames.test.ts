import { EXAMS } from '@exam-content/index';

import { englishName, localName } from '@/lib/examNames';

const ids = EXAMS.flatMap((exam) =>
  exam.sections.flatMap((s) => [
    s.id,
    ...s.domains.flatMap((d) => [d.id, ...d.skills.map((k) => k.id)]),
  ]),
);

describe('시험 영역·스킬 이름', () => {
  it('모든 시험의 이름이 영어로 있다', () => {
    expect(ids.filter((id) => englishName(id) === id)).toEqual([]);
  });

  it.each(['ko', 'zh-Hans', 'ja', 'vi'])('%s: 빠진 이름이 없다', (language) => {
    expect(ids.filter((id) => localName(id, language) === englishName(id))).toEqual([]);
  });
});
