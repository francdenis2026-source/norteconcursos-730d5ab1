import { useEffect, useRef } from "react";
import "@/styles/norte-signature-cube.css";

const emblem = "/media/brand/norte-identity/emblema.svg";
const wordmark = "/media/brand/norte-identity/nome-escuro.svg";
const faces = ["front", "right", "back", "left", "top", "bottom"] as const;

/** Solid institutional object, not a segmented puzzle. Motion never splits the logo. */
export function NorteSignatureCube({ paused = false }: { paused?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let visible = true;
    const sync = () => {
      el.dataset["inactive"] = String(document.hidden || !visible);
    };
    const observer = typeof IntersectionObserver === "undefined" ? null :
      new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; sync(); });
    observer?.observe(el);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => { observer?.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, []);
  return (
    <div ref={host} className="norte-signature-cube" data-paused={paused} role="img" aria-label="Cubo tridimensional grafite com a logomarca oficial Norte Concursos">
      <div className="norte-signature-cube__shadow" aria-hidden="true" />
      <div className="norte-signature-cube__solid" aria-hidden="true">
        {faces.map(face => (
          <div className="norte-signature-cube__face" data-face={face} key={face}>
            <div className="norte-signature-cube__lockup">
              <img className="norte-signature-cube__emblem" src={emblem} width={512} height={512} alt="" decoding="async" />
              {face !== "top" && face !== "bottom" && <img className="norte-signature-cube__wordmark" src={wordmark} width={420} height={170} alt="" decoding="async" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
