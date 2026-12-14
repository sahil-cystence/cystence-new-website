import type { Dictionary } from "@/utils/getDictionary";

type V = Dictionary["productsPage"]["viz"];

/* Small illustrations for the wide module cards. Decorative: the card text carries the meaning. */
export default function ModuleViz({ id, v }: { id: string; v: V }) {
  if (id === "fbr")
    return (
      <div className="pp-viz pp-viz-fbr" aria-hidden="true">
        <span className="pp-viz-cap">{v.fbrRules}</span>
        <ol>
          {v.fbrSteps.map((s, i) => (
            <li key={s} style={{ transitionDelay: `${0.3 + i * 0.25}s` }}>
              <i>{i + 1}</i>
              {s}
            </li>
          ))}
        </ol>
        <span className="pp-viz-ok">{v.fbrRef}</span>
      </div>
    );
  if (id === "bi")
    return (
      <div className="pp-viz pp-viz-bi" aria-hidden="true">
        <div className="pp-viz-bihead">
          <b>{v.biTitle}</b>
          <span>{v.biMeta}</span>
        </div>
        <ul>
          {v.biBranches.map((b, i) => (
            <li key={b}>
              <span>{b}</span>
              <i style={{ width: `${[86, 72, 58, 64, 44][i] ?? 50}%`, transitionDelay: `${0.3 + i * 0.07}s` }} />
            </li>
          ))}
        </ul>
      </div>
    );
  if (id === "audit")
    return (
      <div className="pp-viz pp-viz-audit" aria-hidden="true">
        <ul>
          {v.audit.map(([what, meta], i) => (
            <li key={what} style={{ transitionDelay: `${0.3 + i * 0.12}s` }}>
              <i />
              <b>{what}</b>
              <span>{meta}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  if (id === "branches")
    return (
      <div className="pp-viz pp-viz-br" aria-hidden="true">
        <svg viewBox="0 0 300 120" preserveAspectRatio="none">
          {[30, 110, 190, 270].map((x) => (
            <path key={x} d={`M${x} 26 C ${x} 70, 150 50, 150 96`} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="pp-viz-brlabels">
          {v.branchLabels.map((b) => (
            <span key={b}>{b}</span>
          ))}
        </div>
        <div className="pp-viz-brcenter">
          <b>{v.branchCenter}</b>
          <span>{v.branchMeta}</span>
        </div>
      </div>
    );
  return null;
}
