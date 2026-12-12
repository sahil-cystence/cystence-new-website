import type { Dictionary } from "@/utils/getDictionary";
import EveryDiagram from "./EveryDiagram";
import "./every.css";

type T = Dictionary["finardsLite"]["product"]["every"];

/* 2. "Every sale, from every counter" — split header + isometric scene (Symmetry: Every task). */
export default function Every({ t }: { t: T }) {
  return (
    <section className="fp-sec sy-every" aria-labelledby="sy-every-title">
      <h2 id="sy-every-title" className="sy-every-title" data-sy-rv="">
        <span>
          <span>{t.title1}</span>
        </span>{" "}
        <span>
          <span>{t.title2}</span>
        </span>
      </h2>
      <div className="sy-every-copy" data-sy-rv="">
        <p className="sy-every-body">{t.body}</p>
      </div>
      <EveryDiagram sources={t.sources} />
    </section>
  );
}
