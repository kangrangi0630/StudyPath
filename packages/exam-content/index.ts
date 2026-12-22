import { ACT } from './act';
import { EIKEN2 } from './eiken';
import { SAT } from './sat';
import { TOEIC } from './toeic';
import type { ExamDef, MisconceptionDef, SkillDef } from './types';

export type * from './types';
export { ACT, EIKEN2, SAT, TOEIC };

export const EXAMS: readonly ExamDef[] = [SAT, ACT, TOEIC, EIKEN2];

/** 프로필의 target_exam_id로 시험을 찾는다. 없거나 모르는 id면 SAT */
export function examById(id: string | null | undefined): ExamDef {
  return EXAMS.find((e) => e.id === id) ?? SAT;
}

/** 스킬 id가 이 시험 것인가 (하위 ID는 상위 ID로 시작한다) */
export function belongsToExam(skillId: string, exam: ExamDef): boolean {
  return skillId.startsWith(`${exam.id}.`);
}

/** 듣기 문항이면 들려주는 방식, 아니면 null (문항의 영역·도메인으로 정한다) */
export function listeningMode(
  exam: ExamDef,
  question: { sectionId: string; domainId: string },
): { heardChoices: boolean } | null {
  const section = exam.sections.find((s) => s.id === question.sectionId);
  if (!section?.audio) return null;
  const domain = section.domains.find((d) => d.id === question.domainId);
  return { heardChoices: domain?.heardChoices ?? false };
}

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
