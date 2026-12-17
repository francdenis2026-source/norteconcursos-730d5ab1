import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { NorteCube, type CubeFace } from "@/components/landing/NorteCube";

const AREAS: { face: CubeFace; image: string; name: string; to: string }[] = [
  { face: "pz", image: "edital", name: "Edital", to: "/dashboard/edital" },
  { face: "px", image: "questoes", name: "Questões", to: "/dashboard/question-trainer" },
  { face: "nz", image: "simulados", name: "Simulados", to: "/dashboard/mock-exams" },
  { face: "nx", image: "plano", name: "Plano", to: "/dashboard/cronograma" },
  { face: "py", image: "erros", name: "Erros", to: "/dashboard/errors" },
  { face: "ny", image: "desempenho", name: "Desempenho", to: "/dashboard/performance" },
];
const IMAGES = Object.fromEntries(AREAS.map((a) => [a.face, a.image])) as Record<CubeFace, string>;

/** Cubo da homepage: cada face é uma área. Girar escolhe, tocar entra. */
export function AreaCube() {
  const navigate = useNavigate();
  const [front, setFront] = useState<CubeFace>("pz");
  const [goTo, setGoTo] = useState<{ face: CubeFace; n: number } | null>(null);
  const index = AREAS.findIndex((a) => a.face === front);
  const area = AREAS[index]!;
  const step = (by: number) => {
    const next = AREAS[(index + by + AREAS.length) % AREAS.length]!;
    setGoTo((old) => ({ face: next.face, n: (old?.n ?? 0) + 1 }));
  };
  return (
    <div className="acube">
      <NorteCube
        images={IMAGES}
        goTo={goTo}
        onFront={setFront}
        onOpen={(face) => void navigate({ to: AREAS.find((a) => a.face === face)!.to })}
      />
      <div className="acube__box">
        <div className="acube__bar">
          <button type="button" onClick={() => step(-1)} aria-label="Face anterior">
            <ChevronLeft aria-hidden="true" />
          </button>
          <Link to={area.to}>
            {area.name} <ArrowRight aria-hidden="true" />
          </Link>
          <button type="button" onClick={() => step(1)} aria-label="Próxima face">
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
        <p>
          Desenvolvido por <strong>Franc D'nis</strong>
        </p>
      </div>
    </div>
  );
}
