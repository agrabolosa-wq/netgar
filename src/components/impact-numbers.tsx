import { useEffect, useRef, useState, type CSSProperties } from "react";

type ImpactNumbersProps = { ca: boolean };

const stateLabels = ["Empreses", "Equip", "Experiència", "Certificacions"];

function useCountUp(target: number, enabled: boolean) {
  const [value, setValue] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!enabled || hasRun.current) return;
    hasRun.current = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(target);
      return;
    }
    const start = performance.now();
    const duration = 1150;
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 4);
      setValue(Math.round(target * eased));
      if (elapsed < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [enabled, target]);

  return value;
}

export function ImpactNumbers({ ca }: ImpactNumbersProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [thirdFill, setThirdFill] = useState(0);
  const [seen, setSeen] = useState([false, false, false, false]);
  const companies = useCountUp(200, seen[0] ?? false);
  const people = useCountUp(110, seen[1] ?? false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const section = sectionRef.current;
      if (!section) return;
      if (window.innerWidth < 1024 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setSeen([true, true, true, true]);
        setThirdFill(1);
        return;
      }
      const rect = section.getBoundingClientRect();
      const range = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-rect.top / range, 0), 1);
      const next = Math.min(Math.floor(progress * 4), 3);
      setActive((current) => current === next ? current : next);
      setSeen((current) => current[next] ? current : current.map((item, index) => item || index === next));
      const localThird = Math.min(Math.max((progress - 0.5) / 0.25, 0), 1);
      setThirdFill(localThird);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const fillStyle = { "--number-fill": `${thirdFill * 100}%` } as CSSProperties;
  const descriptions = ca
    ? ["Empreses confien en nosaltres.", "Professionals fan possible Netgar.", "Anys d'experiència al territori."]
    : ["Empresas confían en nosotros.", "Profesionales hacen posible Netgar.", "Años de experiencia en el territorio."];

  return (
    <section ref={sectionRef} className={`impact-story impact-story-state-${active}`} aria-label={ca ? "Netgar en xifres" : "Netgar en cifras"}>
      <div className="impact-stage">
        <div className="impact-grid home-shell">
          <div className="impact-scenes">
            <article className={`impact-scene ${active === 0 ? "is-active" : active > 0 ? "is-past" : ""}`}>
              <p className="impact-kicker">01 · {stateLabels[0]}</p>
              <div className="impact-number font-display"><span className="impact-count-desktop">+{companies}</span><span className="impact-count-mobile">+200</span></div>
              <p className="impact-copy">{descriptions[0]}</p>
            </article>

            <article className={`impact-scene ${active === 1 ? "is-active" : active > 1 ? "is-past" : ""}`}>
              <p className="impact-kicker">02 · {stateLabels[1]}</p>
              <div className="impact-number font-display"><span className="impact-count-desktop">+{people}</span><span className="impact-count-mobile">+110</span></div>
              <p className="impact-copy">{descriptions[1]}</p>
            </article>

            <article className={`impact-scene ${active === 2 ? "is-active" : active > 2 ? "is-past" : ""}`}>
              <p className="impact-kicker">03 · {stateLabels[2]}</p>
              <div className="impact-number impact-number-outline font-display" style={fillStyle} data-number="30">30</div>
              <p className="impact-copy">{descriptions[2]}</p>
            </article>

            <article className={`impact-scene impact-certifications ${active === 3 ? "is-active" : ""}`}>
              <p className="impact-kicker">04 · {stateLabels[3]}</p>
              <h2 className="impact-cert-title font-display">
                <span>{ca ? "Qualitat que es pot" : "Calidad que se puede"}</span>
                <span className="impact-cert-accent">{ca ? "demostrar." : "demostrar."}</span>
              </h2>
              <div className="impact-iso-grid">
                <div className="impact-iso">
                  <span className="impact-iso-word">ISO</span><strong className="font-display">9001</strong>
                  <p>{ca ? "Gestió de la qualitat" : "Gestión de la calidad"}</p>
                </div>
                <div className="impact-iso">
                  <span className="impact-iso-word">ISO</span><strong className="font-display">14001</strong>
                  <p>{ca ? "Gestió ambiental" : "Gestión ambiental"}</p>
                </div>
              </div>
            </article>
          </div>

          <nav className="impact-nav" aria-label={ca ? "Progrés de les xifres" : "Progreso de las cifras"}>
            {stateLabels.map((label, index) => (
              <div key={label} className={index === active ? "is-active" : ""}>
                <span>0{index + 1}</span><i aria-hidden="true" /><span>{label}</span>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}