import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import type { LawRef } from "@/lib/penalCase";

/** Artigo citado: abre o dispositivo no percurso artigo a artigo. */
export function RefLink({ to, children }: { to: LawRef; children?: ReactNode }) {
  return <Link to="/dashboard/legal-course/$slug" params={{ slug: to.slug }} search={(to.art ? { art: to.art } : {}) as never}>{children ?? to.label}</Link>;
}
