import type { Dictionary } from "@/utils/getDictionary";
import { Glyph, Mark } from "../Finards-Lite/product/icons";

type M = Dictionary["productsPage"]["flagship"]["mock"];

const NAV_ICONS = ["receipt", "box", "sheet", "upload", "store"];
const BARS = [38, 52, 44, 66, 58, 80, 72, 92];

function Check() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="7" fill="currentColor" opacity="0.14" />
      <path d="M4 7.2l2 2 4-4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* Crafted mini UI of Finards Lite: sales chart, an invoice being filed to IRIS, branches and a Finards AI nudge. */
export default function FlagshipMock({ m }: { m: M }) {
  return (
    <div className="pp-mock" aria-hidden="true">
      <div className="pp-mock-win">
        <div className="pp-mock-bar">
          <span className="pp-mock-logo">
            <Mark size={16} color="#fff" />
          </span>
          <span className="pp-mock-app">{m.app}</span>
          <span className="pp-mock-dots">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="pp-mock-body">
          <ul className="pp-mock-nav">
            {m.nav.map((n, i) => (
              <li key={n} className={i === 0 ? "on" : undefined}>
                <Glyph name={NAV_ICONS[i]} size={15} color="currentColor" />
                <span>{n}</span>
              </li>
            ))}
          </ul>
          <div className="pp-mock-main">
            <div className="pp-mock-tile pp-mock-sales">
              <div className="pp-mock-head">
                <b>{m.salesTitle}</b>
                <span className="pp-mock-live">
                  <i />
                  {m.salesMeta}
                </span>
              </div>
              <div className="pp-mock-bars">
                {BARS.map((h, i) => (
                  <i key={i} style={{ height: `${h}%`, transitionDelay: `${0.35 + i * 0.05}s` }} />
                ))}
              </div>
            </div>
            <div className="pp-mock-row">
              <div className="pp-mock-tile pp-mock-inv">
                <span className="pp-mock-kicker">{m.invoice}</span>
                <b className="pp-mock-cust">{m.customer}</b>
                <ul className="pp-mock-checks">
                  {m.checks.map((c) => (
                    <li key={c}>
                      <Check />
                      {c}
                    </li>
                  ))}
                </ul>
                <span className="pp-mock-status">
                  <i />
                  {m.status}
                </span>
              </div>
              <div className="pp-mock-tile pp-mock-br">
                <ul>
                  {m.branches.map((b, i) => (
                    <li key={b}>
                      <i className={i === 2 ? "warn" : undefined} />
                      {b}
                    </li>
                  ))}
                </ul>
                <span className="pp-mock-alert">{m.alert}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="pp-mock-ai">
        <span className="pp-mock-ai-av">
          <Mark size={14} color="#fff" />
        </span>
        <span>
          <b>{m.aiFrom}</b>
          {m.aiMsg}
        </span>
      </div>
    </div>
  );
}
