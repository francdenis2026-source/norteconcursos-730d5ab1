import type { LegalCourse } from "./legalCourses";
import { compareLawChronology, compareMaterialRevision } from "./legalChronology";
import { materialLawSlug } from "./legalLibrary";
import { libraryDisciplines } from "./libraryOrganization";
import type { StudyMaterialSummary } from "./studyMaterials";

export type ShelfLaw = { course: LegalCourse; related: StudyMaterialSummary[] };
export type LibraryShelf = {
  /** Nome da matéria; também é a chave da prateleira. */
  name: string;
  /** Leis com leitura artigo por artigo, da alteração mais recente à mais antiga. */
  laws: ShelfLaw[];
  /** Guias que não pertencem a uma dessas leis. */
  materials: StudyMaterialSummary[];
};

/** Ordem de estudo das áreas de lei; as demais matérias vêm depois, em ordem alfabética. */
const LAW_ORDER = [
  "Direito Penal",
  "Direito Processual Penal",
  "Legislação penal extravagante",
  "Proteção de pessoas e violência doméstica",
  "Trânsito — CTB",
  "Direitos humanos — uso da força",
  "Legislação específica da Polícia Federal",
  "Proteção social — pensões",
];
const rank = (name: string) => {
  const at = LAW_ORDER.indexOf(name);
  return at < 0 ? LAW_ORDER.length : at;
};

/** Cada material aparece uma vez: dentro da sua lei ou na lista da sua matéria. */
export function libraryShelves(materials: StudyMaterialSummary[], courses: LegalCourse[]): LibraryShelf[] {
  const bySlug = new Map(courses.map((course) => [course.slug, course]));
  return libraryDisciplines(materials)
    .map(([name, list]) => {
      const laws = new Map<string, ShelfLaw>();
      const loose: StudyMaterialSummary[] = [];
      for (const item of list) {
        const slug = materialLawSlug(item);
        const course = slug ? bySlug.get(slug) : undefined;
        if (!course) {
          loose.push(item);
          continue;
        }
        const law = laws.get(course.slug) ?? { course, related: [] };
        if (item.slug !== course.material_slug) law.related.push(item);
        laws.set(course.slug, law);
      }
      return {
        name,
        laws: [...laws.values()]
          .map((law) => ({ ...law, related: law.related.sort(compareMaterialRevision) }))
          .sort((a, b) => compareLawChronology(a.course, b.course)),
        materials: loose.sort(
          (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.title.localeCompare(b.title, "pt-BR"),
        ),
      };
    })
    .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name, "pt-BR"));
}

/** "Lei 11.343/2006 — Lei de Drogas" vira nome e número, para a lista mostrar primeiro o que se reconhece. */
export function lawNameParts(title: string): { name: string; act: string } {
  const clean = title.replace(/ — leitura atualizada$/, "").replace(/^(?:CP|CPP|CTB|ECA|LEP|CIN|ICN) · /, "");
  const [first = "", ...rest] = clean.split(" — ");
  if (!rest.length) return { name: first, act: "" };
  const second = rest.join(" — ");
  return /\d/.test(first) && /^(lei|decreto|constitui|portaria|instru|resolu)/i.test(first)
    ? { name: second, act: first }
    : { name: first, act: second };
}

