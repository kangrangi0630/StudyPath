import {
  buildStudyPlan,
  mockDue,
  planPhase,
  prioritizeSkills,
  type PlannerInput,
} from '../planner';

const skills = [
  { skillId: 'rw.a', domainId: 'rw.d', sectionId: 'rw', mastery: 0.8 },
  { skillId: 'rw.b', domainId: 'rw.d', sectionId: 'rw', mastery: 0.2 },
  { skillId: 'm.a', domainId: 'm.d', sectionId: 'm', mastery: 0.4 },
  { skillId: 'm.b', domainId: 'm.d', sectionId: 'm' },
];

const base: PlannerInput = {
  today: '2026-12-19',
  testDate: '2027-03-13',
  dailyMinutes: 30,
  skills,
  dueReviewQuestions: 0,
  dueVocabCards: 0,
  remainingNewQuestions: null,
};

describe('planPhase', () => {
  it('남은 날로 단계', () => {
    expect(planPhase(null)).toBe('foundation');
    expect(planPhase(84)).toBe('foundation');
    expect(planPhase(30)).toBe('practice');
    expect(planPhase(10)).toBe('final');
  });
});

describe('prioritizeSkills', () => {
  it('약한 스킬 먼저, 측정 전(0.5로 봄)은 확인하려고 조금 앞으로', () => {
    expect(prioritizeSkills(skills, 'foundation')).toEqual(['rw.b', 'm.b', 'm.a', 'rw.a']);
  });
});

describe('prioritizeSkills: 배점·휴식·바닥난 문제', () => {
  const s = (skillId: string, extra: object = {}) => ({
    skillId,
    domainId: 'd',
    sectionId: 'x',
    mastery: 0.5,
    ...extra,
  });

  it('숙련도가 같으면 배점이 큰 스킬 먼저', () => {
    const list = [s('small', { weight: 10 }), s('big', { weight: 80 })];
    expect(prioritizeSkills(list, 'foundation')).toEqual(['big', 'small']);
  });

  it('어제 연습한 약한 스킬은 쉬고, 며칠 뒤 다시 맨 앞으로', () => {
    const list = (lastPractised: string) => [s('weak', { mastery: 0.3, lastPractised }), s('mid')];
    expect(prioritizeSkills(list('2026-12-18'), 'foundation', '2026-12-19')[0]).toBe('mid');
    expect(prioritizeSkills(list('2026-12-12'), 'foundation', '2026-12-19')[0]).toBe('weak');
  });

  it('측정 전 스킬은 앞으로, 새 문제가 없는 스킬은 뒤로', () => {
    expect(
      prioritizeSkills(
        [
          s('empty', { mastery: 0.2, exhausted: true }),
          s('known'),
          s('new', { mastery: undefined }),
        ],
        'foundation',
      ),
    ).toEqual(['new', 'known', 'empty']);
  });
});

describe('buildStudyPlan', () => {
  it('오늘 이미 푼 만큼 오늘의 세트에서 뺀다', () => {
    const part = buildStudyPlan({ ...base, doneToday: { newQuestions: 6, reviewQuestions: 0 } });
    expect(part.today.newQuestions).toBe(9);
    const all = buildStudyPlan({
      ...base,
      dueReviewQuestions: 5,
      doneToday: { newQuestions: 7, reviewQuestions: 10 },
    });
    expect(all.today).toMatchObject({ newQuestions: 0, reviewQuestions: 0, estimatedMinutes: 0 });
  });

  it('복습이 없으면 시간을 새 문제로, 영역을 번갈아 집중', () => {
    const plan = buildStudyPlan(base);
    expect(plan.daysLeft).toBe(84);
    expect(plan.today.newQuestions).toBe(15);
    expect(plan.today.focusSkillIds).toEqual(['rw.b', 'm.b']);
    expect(plan.week).toHaveLength(7);
    expect(plan.week[1].focusSkillIds).toEqual(['rw.a', 'm.a']);
    expect(plan.today.estimatedMinutes).toBe(30);
  });

  it('복습은 시간의 절반까지, 무료 한도를 넘지 않는다', () => {
    const plan = buildStudyPlan({
      ...base,
      dueReviewQuestions: 40,
      dueVocabCards: 8,
      remainingNewQuestions: 3,
    });
    expect(plan.today.reviewQuestions).toBe(10);
    expect(plan.today.vocabCards).toBe(8);
    expect(plan.today.newQuestions).toBe(3);
  });

  it('시험 직전은 계획 기간을 줄이고 시험일 없이도 동작', () => {
    expect(buildStudyPlan({ ...base, testDate: '2026-12-22' }).week).toHaveLength(3);
    const open = buildStudyPlan({ ...base, testDate: null });
    expect(open.daysLeft).toBeNull();
    expect(open.week).toHaveLength(7);
  });

  it('같은 입력이면 같은 계획', () => {
    expect(buildStudyPlan(base)).toEqual(buildStudyPlan(base));
  });
});

describe('mockDue', () => {
  const today = '2026-12-22';
  it('시험이 가까울수록 자주 권한다', () => {
    const due = (testDate: string | null, lastTestOn: string) =>
      mockDue({ today, testDate, lastTestOn });
    expect(due(null, '2026-11-25')).toBe(false); // 27일 전
    expect(due(null, '2026-11-24')).toBe(true); // 28일 전
    expect(due('2027-01-30', '2026-12-09')).toBe(false); // practice, 13일 전
    expect(due('2027-01-30', '2026-12-08')).toBe(true);
    expect(due('2027-01-01', '2026-12-15')).toBe(true); // final, 7일 전
  });
  it('시험 직전 이틀과 진단 전에는 권하지 않는다', () => {
    expect(mockDue({ today, testDate: '2026-12-24', lastTestOn: '2026-11-01' })).toBe(false);
    expect(mockDue({ today, testDate: '2026-12-25', lastTestOn: '2026-11-01' })).toBe(true);
    expect(mockDue({ today, testDate: null, lastTestOn: null })).toBe(false);
  });
});
