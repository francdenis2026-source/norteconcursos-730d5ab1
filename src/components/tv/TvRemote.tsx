import * as React from "react";
import { AArrowDown, AArrowUp, ChevronDown, ChevronUp, Loader2, Pause, Play, RotateCcw, RotateCw, Tv, Unplug, Volume2, VolumeX, X } from "lucide-react";
import { useLocation } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Hint } from "@/components/ui/hint";
import { TV_CODE_SIZE, typed } from "@/lib/tvProtocol";
import { closeTv, connectTv, disconnectTv, mirrorScreen, openTv, pauseMirror, resumeTv, tvCommand, tvPosition, tvScroll, tvSize, tvStop, useTv } from "@/lib/tvLink";
import "./tv-remote.css";

const clock = (s: number) => {
  const v = Math.max(0, Math.floor(s)), h = Math.floor(v / 3600), m = Math.floor((v % 3600) / 60);
  return `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(v % 60).padStart(2, "0")}`;
};
const RATES = [1, 1.25, 1.5, 1.75, 2, 0.75];

export function TvButton() {
  const { status } = useTv();
  const label = status === "on" ? "TV conectada: abrir o controle" : "Ver na TV";
  return (
    <Hint content={label}>
      <button type="button" className="app-top-btn tvr-trigger" data-status={status} aria-label={label} onClick={openTv}><Tv aria-hidden="true" /></button>
    </Hint>
  );
}

/** Controle da TV: conecta pelo código e comanda o que aparece lá. */
export function TvRemote() {
  const tv = useTv();
  React.useEffect(resumeTv, []);
  const on = tv.status === "on" || tv.status === "lost";
  return (
    <Dialog open={tv.open} onOpenChange={(open) => (open ? openTv() : closeTv())}>
      <DialogContent className="tvr" onOpenAutoFocus={(e) => { if (on) e.preventDefault(); }}>
        <header className="tvr-head">
          <Tv aria-hidden="true" />
          <div>
            <DialogTitle>{on ? "TV conectada" : "Ver na TV"}</DialogTitle>
            <DialogDescription>{on ? (tv.status === "lost" ? "Sem conexão. Tentando de novo…" : `Código ${tv.code}`) : "Aulas, leis e questões na tela grande."}</DialogDescription>
          </div>
          <button type="button" className="tvr-x" aria-label="Fechar" onClick={closeTv}><X aria-hidden="true" /></button>
        </header>
        {on ? <Controls /> : <Pairing />}
      </DialogContent>
    </Dialog>
  );
}

function Pairing() {
  const { status, error, waiting, code } = useTv();
  const [value, setValue] = React.useState("");
  const [host, setHost] = React.useState("");
  React.useEffect(() => setHost(window.location.host.replace(/^www\./, "")), []);
  const busy = status === "connecting";
  return (
    <form className="tvr-pair" onSubmit={(e) => { e.preventDefault(); connectTv(value); }}>
      {waiting && <p className="tvr-wait">Conecte a TV para assistir <b>{waiting}</b>.</p>}
      <ol>
        <li>Abra o navegador da TV, do videogame ou de outro computador.</li>
        <li>Entre em <b className="tvr-url">{host}/tv</b></li>
        <li>Aponte a câmera do celular para o quadro que aparecer ou digite o código aqui.</li>
      </ol>
      <label htmlFor="tvr-code">Código da TV</label>
      <div className="tvr-code">
        <input
          id="tvr-code" value={busy ? code : value} disabled={busy} maxLength={TV_CODE_SIZE + 2} placeholder="ABC234"
          autoComplete="off" autoCapitalize="characters" spellCheck={false} aria-invalid={!!error} aria-describedby={error ? "tvr-error" : undefined}
          onChange={(e) => setValue(typed(e.target.value))}
        />
        <button type="submit" className="tvr-main" disabled={busy || value.length < TV_CODE_SIZE}>{busy ? <><Loader2 className="tvr-spin" aria-hidden="true" /> Conectando</> : "Conectar"}</button>
      </div>
      {error && <p id="tvr-error" role="alert" className="tvr-error">{error}</p>}
      <details>
        <summary>A TV não tem navegador?</summary>
        <p>Um Chromecast, Fire TV, TV Box, videogame ou notebook ligado à TV também serve. Outra saída é espelhar a tela do celular: Transmitir no Android ou AirPlay no iPhone.</p>
      </details>
    </form>
  );
}

function Controls() {
  const s = useTv();
  const view = s.tv?.view ?? "idle";
  const [miss, setMiss] = React.useState("");
  const { pathname } = useLocation();
  React.useEffect(() => setMiss(""), [pathname]);
  const mirror = () => setMiss(mirrorScreen() ? "" : "Esta tela ainda está vazia. Abra uma área e ela aparece na TV.");
  return (
    <div className="tvr-body">
      {view === "video" && s.tv?.video && <VideoControls />}
      {view === "page" && (
        <section className="tvr-now" aria-label="Texto na TV">
          <p className="tvr-title"><small>{s.follow ? "Acompanhando sua tela" : "Texto parado na TV"}</small><b>{s.pageTitle || "Texto na TV"}</b></p>
          <div className="tvr-row">
            <button type="button" onClick={() => tvScroll(-1)}><ChevronUp aria-hidden="true" /> Subir</button>
            <button type="button" onClick={() => tvScroll(1)}><ChevronDown aria-hidden="true" /> Descer</button>
            <button type="button" aria-label="Diminuir a letra na TV" disabled={(s.tv?.size ?? 1) <= 0.7} onClick={() => tvSize((s.tv?.size ?? 1) - 0.1)}><AArrowDown aria-hidden="true" /></button>
            <button type="button" aria-label="Aumentar a letra na TV" disabled={(s.tv?.size ?? 1) >= 1.6} onClick={() => tvSize((s.tv?.size ?? 1) + 0.1)}><AArrowUp aria-hidden="true" /></button>
          </div>
          <label className="tvr-follow"><input type="checkbox" checked={s.follow} onChange={(e) => (e.target.checked ? mirror() : pauseMirror())} /> <span>Acompanhar o que eu abrir e rolar aqui</span></label>
          <p className="tvr-hint">Pode fechar esta janela e navegar: a TV acompanha.</p>
        </section>
      )}
      {view === "idle" && <p className="tvr-hint">Toque no botão abaixo e a TV passa a acompanhar tudo o que você abrir aqui. Para assistir a uma aula, toque em <b>TV</b> no player da Videoteca.</p>}
      {!(view === "page" && s.follow) && <button type="button" className="tvr-main" onClick={mirror}>Mostrar esta tela na TV</button>}
      {miss && <p role="alert" className="tvr-error">{miss}</p>}
      <footer className="tvr-foot">
        {view !== "idle" && <button type="button" onClick={tvStop}>Limpar a TV</button>}
        <button type="button" onClick={() => disconnectTv()}><Unplug aria-hidden="true" /> Desconectar</button>
      </footer>
    </div>
  );
}

function VideoControls() {
  const s = useTv();
  const v = s.tv!.video!;
  const [, tick] = React.useReducer((n: number) => n + 1, 0);
  const [drag, setDrag] = React.useState<number | null>(null);
  React.useEffect(() => { const id = window.setInterval(tick, 1000); return () => window.clearInterval(id); }, []);
  const pos = drag ?? tvPosition(s);
  const playing = v.status === "playing";
  const release = () => { if (drag !== null) { tvCommand("seek", drag); setDrag(null); } };
  const label = { loading: "Carregando na TV", playing: "Tocando na TV", paused: "Em pausa na TV", ended: "Aula finalizada", error: "Esta aula não abriu na TV" }[v.status];
  return (
    <section className="tvr-now" aria-label="Aula na TV">
      <p className="tvr-title"><small role="status">{label}</small><b>{s.video?.title ?? "Videoaula"}</b></p>
      <div className="tvr-time">
        <span>{clock(pos)}</span>
        <input type="range" aria-label="Posição da aula na TV" aria-valuetext={`${clock(pos)} de ${clock(v.dur)}`} min={0} max={Math.max(1, Math.floor(v.dur))} value={Math.floor(pos)} disabled={!v.dur}
          onChange={(e) => setDrag(Number(e.target.value))} onPointerUp={release} onKeyUp={release} onBlur={release} />
        <span>{clock(v.dur)}</span>
      </div>
      <div className="tvr-row tvr-play">
        <button type="button" aria-label="Voltar 10 segundos" onClick={() => tvCommand("seek", Math.max(0, pos - 10))}><RotateCcw aria-hidden="true" /> 10</button>
        <button type="button" className="tvr-main" aria-label={playing ? "Pausar na TV" : "Reproduzir na TV"} onClick={() => tvCommand(playing ? "pause" : "play")}>{playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}</button>
        <button type="button" aria-label="Avançar 10 segundos" onClick={() => tvCommand("seek", pos + 10)}>10 <RotateCw aria-hidden="true" /></button>
        <button type="button" aria-label={`Velocidade ${v.rate} vezes. Alterar`} onClick={() => tvCommand("rate", RATES[(RATES.indexOf(v.rate) + 1) % RATES.length]!)}>{String(v.rate).replace(".", ",")}×</button>
      </div>
      <div className="tvr-time">
        <button type="button" aria-pressed={v.muted} aria-label={v.muted ? "Ligar o som da TV" : "Silenciar a TV"} onClick={() => tvCommand("mute", !v.muted)}>{v.muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}</button>
        <input type="range" aria-label="Volume da aula na TV" min={0} max={100} step={5} value={v.muted ? 0 : v.volume} onChange={(e) => tvCommand("volume", Number(e.target.value))} />
      </div>
    </section>
  );
}
