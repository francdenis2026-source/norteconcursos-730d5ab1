/** Only link subjects with genuine curricular overlap; never equate Direito Administrativo with Administração Geral.
 * A lista vive em materialAreas.ts (fonte única das pontes); aqui só o formato que as telas já usam. */
import { SUBJECT_GUIDES, subjectGuideFor, subjectGuideUrl, type SubjectGuide } from "./materialAreas";

export type PcAcStudyResource = {
  courseId: SubjectGuide["id"];
  label: string;
  subject: string;
  contestNote: string;
};
export const pcAcStudyResources: PcAcStudyResource[] = SUBJECT_GUIDES.map((guide) => ({
  courseId: guide.id,
  label: `${guide.name} · ${guide.lessons} aulas`,
  subject: guide.name,
  contestNote: guide.contestNote,
}));
export const pcAcStudyResourceUrl = (courseId: PcAcStudyResource["courseId"]) =>
  subjectGuideUrl(courseId);
export function findPcAcStudyResource(
  subject: string | undefined | null,
): PcAcStudyResource | undefined {
  const guide = subjectGuideFor(subject);
  return guide ? pcAcStudyResources.find((resource) => resource.courseId === guide.id) : undefined;
}
