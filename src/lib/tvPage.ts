import qrcode from "qrcode-generator";
import css from "@/tv/receiver.css?raw";
import script from "@/tv/receiver.js?raw";
import { supabaseAnonKey, supabaseUrl } from "@/integrations/supabase/client";
import { cleanTvCode, newTvCode, tvTopic } from "./tvProtocol";

/**
 * Página da TV: HTML, CSS e JavaScript simples, sem React nem o CSS do site.
 * Navegador de televisão costuma estar anos atrás do celular e não abriria o aplicativo inteiro.
 */
export function tvPageHtml(requestUrl: string): string {
  const url = new URL(requestUrl);
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(url.hostname);
  const origin = `${local ? url.protocol : "https:"}//${url.host}`;
  const code = cleanTvCode(url.searchParams.get("c")) || newTvCode();
  const qr = qrcode(0, "M");
  qr.addData(`${origin}/dashboard?tv=${code}`);
  qr.make();
  const n = qr.getModuleCount();
  let path = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) path += `M${x} ${y}h1v1h-1z`;
  const config = JSON.stringify({
    code,
    topic: `realtime:${tvTopic(code)}`,
    socket: `${supabaseUrl.replace(/^http/, "ws")}/realtime/v1/websocket?apikey=${encodeURIComponent(supabaseAnonKey)}&vsn=1.0.0`,
    files: supabaseUrl,
  }).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Norte Concursos na TV</title>
<link rel="icon" href="/favicon.ico">
<style>${css}</style>
</head>
<body data-view="pair">
<div id="pair" class="view">
  <div class="how">
    <img class="logo" src="/media/brand/norte-logo-escuro.svg" alt="Norte Concursos">
    <h1>Estude pela TV</h1>
    <ol>
      <li>Aponte a câmera do celular para o quadro ao lado.</li>
      <li>Entre na sua conta, se for pedido.</li>
      <li>Escolha uma aula, uma lei ou uma questão e envie para cá.</li>
    </ol>
    <button id="sound" type="button">Ligar som e tela cheia</button>
    <p id="net" class="net">Conectando…</p>
  </div>
  <div class="join">
    <svg class="qr" viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges" role="img" aria-label="Código para conectar o celular"><path fill="#fff" d="M-3-3h${n + 6}v${n + 6}h-${n + 6}z"/><path fill="#0e181f" d="${path}"/></svg>
    <p>Ou toque em <b>TV</b> no aplicativo e digite</p>
    <p class="code" aria-label="Código ${code.split("").join(" ")}">${code.slice(0, 3)}<i></i>${code.slice(3)}</p>
  </div>
</div>
<div id="idle" class="view">
  <img class="logo" src="/media/brand/norte-logo-escuro.svg" alt="Norte Concursos">
  <h1>TV conectada</h1>
  <p>Escolha no celular o que quer ver aqui.</p>
  <button id="other" type="button">Conectar outro aparelho</button>
</div>
<div id="video" class="view">
  <div id="stage"></div>
  <div id="cover"></div>
  <div id="bar"><b id="vtitle"></b><div id="track"><i id="fill"></i></div><span id="vtime"></span></div>
</div>
<div id="page" class="view">
  <div class="top"><b id="ptitle"></b><span id="pkicker"></span></div>
  <div id="scroll"><div id="sheet"></div></div>
  <div class="read"><i id="read"></i></div>
</div>
<div id="note" role="status"></div>
<script>var TV=${config};</script>
<script>${script.replace(/<\/script/gi, "<\\/script")}</script>
</body>
</html>`;
}
