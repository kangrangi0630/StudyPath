import { scoreShares, skillPriorities } from '../priority';

const sections = [
  {
    id: 'math',
    scoreScale: { min: 200, max: 800 },
    domains: [
      { id: 'math.alg', weight: 0.5, skills: [{ id: 'math.alg.a' }, { id: 'math.alg.b' }] },
      { id: 'math.geo', weight: 0.5, skills: [{ id: 'math.geo.a' }] },
    ],
  },
];

describe('skillPriorities', () => {
  it('점수 몫 × 숙련도 부족분으로 정렬', () => {
    const result = skillPriorities(
      sections,
      new Map([
        ['math.alg.a', 0.35],
        ['math.alg.b', 0.85],
        ['math.geo.a', 0.6],
      ]),
    );
    // alg.a: 600×0.5/2 × 0.5 = 75, geo.a: 600×0.5 × 0.25 = 75 → id 순, alg.b: 0
    expect(result.map((p) => [p.skillId, p.gain])).toEqual([
      ['math.alg.a', 75],
      ['math.geo.a', 75],
    ]);
  });

  it('측정 전 스킬은 0.5로 보고 measured=false, limit 적용', () => {
    const [top] = skillPriorities(sections, new Map(), { limit: 1 });
    expect(top).toMatchObject({ skillId: 'math.geo.a', measured: false, mastery: 0.5, gain: 105 });
  });

  it('비중이 없으면 도메인을 같은 비중으로', () => {
    const noWeight = [
      { ...sections[0], domains: sections[0].domains.map(({ weight: _w, ...d }) => d) },
    ];
    expect(skillPriorities(noWeight, new Map()).map((p) => p.gain)).toEqual([105, 53, 53]);
  });
});

describe('scoreShares', () => {
  it('영역 점수 폭 × 도메인 비중 ÷ 스킬 수', () => {
    expect([...scoreShares(sections)]).toEqual([
      ['math.alg.a', 150],
      ['math.alg.b', 150],
      ['math.geo.a', 300],
    ]);
  });
});
