import { SAT } from './sat';
import type { ExamDef, MisconceptionDef, SkillDef } from './types';

export type * from './types';
export { SAT };

export const EXAMS: readonly ExamDef[] = [SAT];

export type SkillPath = {
  examId: string;
  sectionId: string;
  domainId: string;
  skill: SkillDef;
};

/** 시험의 모든 스킬을 상위 계층 ID와 함께 펼친다 */
export function listSkills(exam: ExamDef): SkillPath[] {
  return exam.sections.flatMap((section) =>
    section.domains.flatMap((domain) =>
      domain.skills.map((skill) => ({
        examId: exam.id,
        sectionId: section.id,
        domainId: domain.id,
        skill,
      })),
    ),
  );
}

export function listMisconceptions(exam: ExamDef): MisconceptionDef[] {
  return listSkills(exam).flatMap(({ skill }) => skill.misconceptions);
}
