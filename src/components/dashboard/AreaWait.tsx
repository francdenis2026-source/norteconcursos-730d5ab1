import "@/styles/area-wait.css";

/** Espera de uma área inteira: ocupa a mesma altura da janela pronta, para nada pular quando os dados chegam. */
export function AreaWait({ label }: { label: string }) {
  return (
    <div className="area-wait" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true"><i /><i /></div>
      <div aria-hidden="true">{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
    </div>
  );
}
