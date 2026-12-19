import { buildStudyPlan, planPhase, prioritizeSkills, type PlannerInput } from '../planner';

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
  it('약한 스킬 먼저, 측정 전은 0.5', () => {
    expect(prioritizeSkills(skills, 'foundation')).toEqual(['rw.b', 'm.a', 'm.b', 'rw.a']);
  });
});

describe('buildStudyPlan', () => {
  it('복습이 없으면 시간을 새 문제로, 영역을 번갈아 집중', () => {
    const plan = buildStudyPlan(base);
    expect(plan.daysLeft).toBe(84);
    expect(plan.today.newQuestions).toBe(15);
    expect(plan.today.focusSkillIds).toEqual(['rw.b', 'm.a']);
    expect(plan.week).toHaveLength(7);
    expect(plan.week[1].focusSkillIds).toEqual(['rw.a', 'm.b']);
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
