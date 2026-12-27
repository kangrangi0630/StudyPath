import { SAT } from '@exam-content/sat';
import type { Difficulty } from '@exam-content/types';

import {
  currentEstimate,
  type DatedResponse,
  recentResponses,
  scoreChange,
  scoreTrend,
} from '../progress';

const sections = SAT.sections;
const rwSkill = sections[0].domains[0].skills[0];
let seq = 0;
const r = (
  date: string,
  correct: boolean,
  difficulty = 3,
  skillId = rwSkill.id,
): DatedResponse => ({
  date,
  correct,
  item: {
    id: `q${(seq += 1)}`,
    sectionId: sections[0].id,
    domainId: sections[0].domains[0].id,
    skillId,
    difficulty: difficulty as Difficulty,
  },
});

describe('progress', () => {
  it('기록이 없으면 추정 없음', () => {
    expect(currentEstimate([], sections)).toBeNull();
  });

  it('스킬당 최근 N개만', () => {
    const many = Array.from({ length: 5 }, (_, i) => r('2026-12-01', i % 2 === 0));
    expect(recentResponses(many, 3).map((x) => x.item.id)).toEqual(
      many.slice(2).map((x) => x.item.id),
    );
  });

  it('주별로 점수가 오르면 추이도 오른다', () => {
    const responses = [
      ...Array.from({ length: 6 }, () => r('2026-12-01', false)),
      ...Array.from({ length: 10 }, () => r('2026-12-09', true, 4)),
      ...Array.from({ length: 10 }, () => r('2026-12-16', true, 5)),
    ];
    const trend = scoreTrend(responses, sections);
    expect(trend.map((p) => p.week)).toEqual(['2026-11-30', '2026-12-07', '2026-12-14']);
    expect(trend[1].estimate).toBeGreaterThan(trend[0].estimate);
    expect(trend[2].estimate).toBeGreaterThanOrEqual(trend[1].estimate);
    expect(trend[2].attempts).toBe(26);
  });
});

describe('scoreChange: 정말 올랐는가', () => {
  const skills = sections.flatMap((s) =>
    s.domains.flatMap((d) => d.skills.map((k) => ({ sectionId: s.id, domainId: d.id, id: k.id }))),
  );
  /** 모든 스킬을 n개씩, 처음 rate만큼 맞힌다 */
  const answers = (date: string, n: number, rate: number): DatedResponse[] =>
    skills.flatMap((k) =>
      Array.from({ length: n }, (_, i) => ({
        date,
        correct: i < n * rate,
        item: {
          id: `s${(seq += 1)}`,
          sectionId: k.sectionId,
          domainId: k.domainId,
          skillId: k.id,
          difficulty: 3 as Difficulty,
        },
      })),
    );

  it('기록이 없으면 말하지 않고, 첫 4주는 재는 중', () => {
    expect(scoreChange([], sections, '2026-12-01')).toBeNull();
    const start = answers('2026-12-01', 4, 0.5);
    expect(scoreChange(start, sections, '2026-12-01')).toEqual({
      status: 'measuring',
      daysLeft: 29,
    });
    expect(scoreChange(start, sections, '2026-12-29')).toMatchObject({ daysLeft: 1 });
    expect(scoreChange(start, sections, '2026-12-30')).toMatchObject({
      status: 'unclear',
      change: 0,
    });
  });

  it('오차보다 큰 채로 일주일이 지나면 그런 것 같다고만 하고, 2주 뒤에도 그대로여야 올랐다·내렸다고 한다', () => {
    const start = answers('2026-12-01', 10, 0.5);
    const later = (rate: number, today: string) =>
      scoreChange([...start, ...answers('2027-02-01', 20, rate)], sections, today);
    expect(later(0.9, '2027-02-01')).toMatchObject({ status: 'unclear' });
    expect(later(0.9, '2027-02-07')).toMatchObject({ status: 'unclear' });
    expect(later(0.9, '2027-02-08')).toMatchObject({ status: 'likely-up' });
    expect(later(0.9, '2027-02-14')).toMatchObject({ status: 'likely-up' });
    expect(later(0.9, '2027-02-15')).toMatchObject({ status: 'up' });
    expect(later(0.2, '2027-02-08')).toMatchObject({ status: 'likely-down' });
    expect(later(0.2, '2027-02-15')).toMatchObject({ status: 'down' });
    const small = later(0.55, '2027-02-15')!;
    expect(small.status).toBe('unclear');
    if (small.status !== 'measuring') {
      expect(small.change).toBeGreaterThan(0);
      expect(small.change).toBeLessThanOrEqual(small.margin);
    }
  });

  it('2주 전에 반대쪽이었으면 확실하다고 하지 않는다', () => {
    const flip = [
      ...answers('2026-12-01', 10, 0.5),
      ...answers('2027-01-20', 20, 0.1),
      ...answers('2027-02-10', 20, 1),
    ];
    expect(scoreChange(flip, sections, '2027-02-05')).toMatchObject({ status: 'down' });
    expect(scoreChange(flip, sections, '2027-02-12')).toMatchObject({ status: 'unclear' });
    expect(scoreChange(flip, sections, '2027-02-18')).toMatchObject({ status: 'likely-up' });
  });

  it('첫 4주 동안 오른 것은 기준에 들어가고 변화로 세지 않는다', () => {
    const early = [...answers('2026-12-01', 10, 0.2), ...answers('2026-12-20', 20, 0.8)];
    expect(scoreChange(early, sections, '2027-01-20')).toMatchObject({ status: 'unclear' });
  });
});
