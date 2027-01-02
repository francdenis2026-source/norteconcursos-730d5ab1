import * as React from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BookOpenCheck, Maximize, Minimize, PlayCircle } from "lucide-react";
import { useTvMode } from "@/lib/tvMode";
import "@/styles/tv-mode.css";

export const Route = createFileRoute("/dashboard/modo-tv")({ component: ModoTvPage });

type Device = "iphone" | "android" | "pc";

const STEPS: Record<Device, string[]> = {
  iphone: [
    "Abra a Central de Controle (deslize a partir do canto superior direito).",
    "Toque em \"Espelhamento de tela\" e escolha a Apple TV ou a TV compatível com AirPlay.",
    "Volte pro Norte Concursos e toque em \"Ativar Modo TV\" abaixo.",
    "Vire o celular deitado (paisagem): na tela cheia do iPhone o espelhamento evita as faixas pretas nas laterais.",
  ],
  android: [
    "Deslize para abrir os ajustes rápidos e toque em \"Transmitir\" (ou \"Cast\"/\"Smart View\", depende do aparelho).",
    "Escolha a TV ou o Chromecast na lista.",
    "Volte pro Norte Concursos e toque em \"Ativar Modo TV\" abaixo.",
    "Vire o celular deitado (paisagem) pra aproveitar a tela inteira da TV.",
  ],
  pc: [
    "Se o computador já abre o Norte Concursos, não precisa espelhar nada: toque em \"Ativar Modo TV\" e use a tela cheia direto.",
    "Pra espelhar de outro aparelho: no Windows use \"Transmitir para esta tela\"; no Mac, AirPlay (se a TV aceitar).",
    "Depois de conectar, volte pro Norte Concursos e toque em \"Ativar Modo TV\" abaixo.",
  ],
};

const DEVICE_LABEL: Record<Device, string> = { iphone: "iPhone", android: "Android", pc: "Computador" };

function ModoTvPage() {
  const navigate = useNavigate();
  const tv = useTvMode();
  const [device, setDevice] = React.useState<Device>("iphone");

  return (
    <div className="tv-home">
      <div className="tv-home__intro">
        <h1>Modo TV</h1>
        <p>
          Tela cheia, sem menus e com letras grandes para estudar espelhando o celular na TV.
          O Norte Concursos não liga o espelhamento sozinho: siga os passos abaixo no seu aparelho
          primeiro, depois ative o Modo TV aqui.
        </p>
      </div>

      <div className="tv-steps">
        <div className="tv-steps__tabs" role="tablist" aria-label="Escolha o aparelho">
          {(Object.keys(STEPS) as Device[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              className="tv-steps__tab"
              aria-pressed={device === key}
              aria-selected={device === key}
              onClick={() => setDevice(key)}
            >
              {DEVICE_LABEL[key]}
            </button>
          ))}
        </div>
        <ol className="tv-steps__list">
          {STEPS[device].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="tv-steps__note">
          No iPhone, a tela cheia de uma página da web tem limitações do próprio sistema — por
          isso o passo a passo acima é pelo espelhamento de tela (AirPlay), não por um app separado.
        </p>
      </div>

      <button
        type="button"
        className="tv-home__start"
        data-variant={tv.active ? "exit" : undefined}
        onClick={tv.active ? tv.exit : tv.enter}
      >
        {tv.active ? <Minimize aria-hidden="true" /> : <Maximize aria-hidden="true" />}
        {tv.active ? "Sair do Modo TV" : "Ativar Modo TV"}
      </button>
      {tv.active && (
        <p className="tv-home__wakelock">
          Tela sempre acesa enquanto o Modo TV estiver ativo (se o navegador do aparelho permitir).
        </p>
      )}

      {tv.active && (
        <div className="tv-home__tiles">
          <button
            type="button"
            className="tv-tile"
            onClick={() => void navigate({ to: "/dashboard/question-trainer", search: { go: "1", limit: "10" } })}
          >
            <BookOpenCheck aria-hidden="true" />
            <strong>Praticar questões</strong>
            <span>Treinador com letras grandes, direto em tela cheia.</span>
          </button>
          <button
            type="button"
            className="tv-tile"
            onClick={() => void navigate({ to: "/dashboard/media" })}
          >
            <PlayCircle aria-hidden="true" />
            <strong>Assistir aulas</strong>
            <span>Videoteca com o player em tela cheia.</span>
          </button>
        </div>
      )}
    </div>
  );
}
