import { createFileRoute } from "@tanstack/react-router";
import { PublicPage, useViews, ViewSwitch } from "@/components/landing/PublicPage";
import { PcacHeroCountdown } from "@/components/landing/PcacHeroCountdown";
import { PcacBanner } from "@/components/landing/PcacBanner";
import { ContestShowcase } from "@/components/landing/ContestShowcase";

export const Route = createFileRoute("/concursos")({
  component: Contests,
  head: () => ({
    meta: [
      { title: "Concursos | Norte Concursos" },
      {
        name: "description",
        content: "Concurso da Polícia Civil do Acre, com contagem regressiva, vagas e edital, e provas anteriores para treinar.",
      },
    ],
  }),
});

const VIEWS = [
  ["concurso-pcac", "PC-AC"],
  ["provas", "Provas anteriores"],
] as const;

function Contests() {
  const [view, setView] = useViews(VIEWS.map(([id]) => id));
  return (
    <PublicPage page="/concursos" name="contests">
      <ViewSwitch label="Escolha o que ver" options={VIEWS} value={view} onChange={setView} />
      <div className="nh-contests" data-view={view}>
        <PcacBanner heading="h1">
          <PcacHeroCountdown />
        </PcacBanner>
        <ContestShowcase />
      </div>
    </PublicPage>
  );
}
