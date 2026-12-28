/**
 * Vídeos que o canal apagou, tornou privados ou não deixa tocar fora do YouTube: nunca entram no catálogo,
 * nem pela lista do código nem pela do banco. Conferidos um a um na incorporação do YouTube em 28/12/2026.
 */
export const VIDEOS_FORA_DO_AR: ReadonlySet<string> = new Set([
  // Apagados ou privados
  "4HzYmwUv744", "1kPiasRxMWk", "KRmY1odLVyg", "c6pukKEQTHw", "Cgc-UaSsQ10", "gWiCXtZk3Tk", "K6sJvqfdBG0",
  // Só tocam no site do YouTube
  "J6uCB4D58YE", "nkql1IOYFe0", "kvcrkhwY8WE", "oXt3X78i6Tg",
]);
