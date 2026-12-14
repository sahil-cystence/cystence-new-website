"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Icon, { NovaMark, type IconName } from "./Icons";
import { useFitScale, useInView, usePrefersReducedMotion } from "./useStage";

type Copy = { before: string; after: string; handle: string; people: string[]; tools: string[]; warn: string; hub: string; steps: string[]; ledger: string };

const TOOL_ICONS: IconName[] = ["sheet", "mail", "chat", "apps", "folder", "doc", "swap", "receipt"];
/* real brand logos for the tools people juggle before NOVA (null = generic icon) */
const TOOL_LOGOS: (string | null)[] = ["excel.svg", "gmail.svg", "slack.svg", null, "google-drive.webp", null, "google-sheets.webp", null];
const LEDGER: { ic: IconName; k: number }[] = [
  { ic: "ledger", k: 0 },
  { ic: "cart", k: 1 },
  { ic: "box", k: 2 },
  { ic: "shelf", k: 3 },
  { ic: "gear", k: 4 },
  { ic: "badge", k: 5 },
  { ic: "wrench", k: 6 },
  { ic: "people", k: 7 },
];
const STEP_ICONS: IconName[] = ["doc", "flow", "ledger", "chart"];

/*
 * Before / after comparison in one frame. The "before" layer builds once on first view (people,
 * tangled wires, a box of disconnected tools, warnings that keep blinking); the "after" layer is
 * clipped from the handle to the right edge and runs a loop of NOVA approving and posting into one
 * ledger. Drag the handle, use the arrow keys on it, or (on phones) switch with the toggle.
 */
export default function Compare({ t, modules }: { t: Copy; modules: string[] }) {
  const frame = useRef<HTMLDivElement>(null);
  const stageBox = useRef<HTMLDivElement>(null);
  const inView = useInView(frame, "-15% 0px");
  const reduce = usePrefersReducedMotion();
  const [pos, setPos] = useState(65);
  const [built, setBuilt] = useState(0);
  const [tick, setTick] = useState(0);
  const [mobileAfter, setMobileAfter] = useState(false);
  const drag = useRef(false);
  const narrow = useNarrow();
  const scale = useFitScale(stageBox, narrow ? 360 : 1392);

  /* build-in of the before layer, once */
  useEffect(() => {
    if (!inView || built >= 9) return;
    const id = window.setTimeout(() => setBuilt(reduce ? 9 : built + 1), reduce ? 0 : built ? 450 : 300);
    return () => clearTimeout(id);
  }, [inView, reduce, built]);

  /* after-layer loop: steps tick, then ledger rows light up, then reset */
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setTick((x) => (x + 1) % 16), 600);
    return () => clearInterval(id);
  }, [inView, reduce]);
  const k = reduce ? 15 : tick;

  const move = useCallback((clientX: number) => {
    const r = frame.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(4, Math.min(96, ((clientX - r.left) / r.width) * 100)));
  }, []);
  const down = (e: PointerEvent) => {
    drag.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    move(e.clientX);
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(4, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(96, p + 5));
  };
  const clip = narrow ? (mobileAfter ? 0 : 100) : pos;
  const b = (n: number) => (built >= n ? " on" : "");

  return (
    <div className="nv-frame nv-cmp" ref={frame} style={{ "--pos": `${clip}%` } as CSSProperties} data-nv-rv="">
      <div className="nv-cmp-stagebox" ref={stageBox}>
        <div className="nv-cmp-stage" style={{ transform: `scale(${scale})` }} aria-hidden="true">
          {/* ---------- before ---------- */}
          <div className="nv-cmp-layer nv-cmp-before">
            <svg className="nv-cmp-wires" viewBox="0 0 1392 700" width="1392" height="700">
              <g className={`nv-cmp-draw${b(2)}`}>
                <path pathLength={1} d="M250 274H386Q406 274 406 254V160Q406 140 426 140H574" />
                <path pathLength={1} d="M250 274H386Q406 274 406 294V380Q406 400 426 400H574" />
                <path pathLength={1} d="M250 426H386Q406 426 406 406V290Q406 270 426 270H574" />
                <path pathLength={1} d="M250 426H386Q406 426 406 446V510Q406 530 426 530H574" />
              </g>
              <g className={`nv-cmp-draw${b(3)}`}>
                <path pathLength={1} d="M574 120V560" />
                <path pathLength={1} d="M790 140H822V560M790 270H822M790 400H822M790 530H822" />
                <path pathLength={1} d="M849 330H1000" />
              </g>
            </svg>
            {t.people.map((p, i) => (
              <div key={p} className={`nv-cmp-node nv-cmp-node-${i}${b(1)}`}>
                <span>
                  <Icon name={i ? "team" : "person"} size={52} strokeWidth={1.2} />
                </span>
                <em dir="auto">{p}</em>
                <i className="nv-port" />
              </div>
            ))}
            <div className={`nv-cmp-box${b(3)}`} />
            {TOOL_ICONS.map((ic, i) => (
              <div key={i} className={`nv-cmp-tool nv-cmp-tool-${i}${b(4 + (i % 4))}`}>
                {TOOL_LOGOS[i] ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small static brand logo
                  <img className="nv-logo nv-logo-sm" src={`/icons/tools/${TOOL_LOGOS[i]}`} alt="" width={30} height={30} draggable={false} />
                ) : (
                  <Icon name={ic} size={30} strokeWidth={1.4} />
                )}
                <em dir="auto">{t.tools[i % t.tools.length]}</em>
              </div>
            ))}
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`nv-cmp-warn nv-cmp-warn-${i}${b(8)}`} title={t.warn}>
                <Icon name="warn" size={14} strokeWidth={1.8} />
              </span>
            ))}
            <p className={`nv-cmp-warntext${b(9)}`} dir="auto">
              <Icon name="warn" size={13} /> {t.warn}
            </p>
          </div>
          {/* ---------- after ---------- */}
          <div className="nv-cmp-layer nv-cmp-after">
            <svg className="nv-cmp-wires" viewBox="0 0 1392 700" width="1392" height="700">
              <path className="nv-cmp-clean" d="M250 274H340Q360 274 360 294V330Q360 350 380 350H520M250 426H340Q360 426 360 406V370Q360 350 380 350M880 350H1000" />
              <circle className="nv-cmp-pulse" r="4" cx="0" cy="0">
                {!reduce && <animateMotion dur="2.4s" repeatCount="indefinite" path="M250 274H340Q360 274 360 294V330Q360 350 380 350H520" />}
              </circle>
              <circle className="nv-cmp-pulse" r="4" cx="0" cy="0">
                {!reduce && <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="M880 350H1000" />}
              </circle>
            </svg>
            {t.people.map((p, i) => (
              <div key={p} className={`nv-cmp-node nv-cmp-node-${i} on`}>
                <span>
                  <Icon name={i ? "team" : "person"} size={52} strokeWidth={1.2} />
                </span>
                <em dir="auto">{p}</em>
                <i className="nv-port" />
              </div>
            ))}
            <div className="nv-cmp-hub">
              <div className="nv-cmp-hub-h">
                <NovaMark size={26} /> {t.hub}
              </div>
              {t.steps.map((st, i) => (
                <div key={st} className={`nv-cmp-step${k > i * 2 ? " on" : ""}`}>
                  <span className="nv-cmp-step-ic">
                    <Icon name={STEP_ICONS[i]} size={16} />
                  </span>
                  <span dir="auto">{st}</span>
                  <b>
                    <Icon name="check" size={12} />
                  </b>
                </div>
              ))}
            </div>
            <div className="nv-cmp-ledger">
              <p dir="auto">{t.ledger}</p>
              {LEDGER.map((l) => (
                <div key={l.ic} className={`nv-cmp-lrow${k >= 8 && k - 8 >= l.k / 1.2 ? " on" : ""}`}>
                  <Icon name={l.ic} size={14} />
                  <span dir="auto">{modules[l.k]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <span className="nv-cmp-tag nv-cmp-tag-b">{t.before}</span>
      <span className="nv-cmp-tag nv-cmp-tag-a">{t.after}</span>
      <button type="button" className="nv-cmp-toggle" onClick={() => setMobileAfter((v) => !v)} aria-pressed={mobileAfter}>
        {mobileAfter ? t.after : t.before}
        <Icon name="swap" size={14} />
      </button>
      <div
        className="nv-cmp-handle"
        role="slider"
        tabIndex={0}
        aria-label={t.handle}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onPointerDown={down}
        onPointerMove={(e) => drag.current && move(e.clientX)}
        onPointerUp={() => (drag.current = false)}
        onPointerCancel={() => (drag.current = false)}
        onKeyDown={key}
      >
        <i>
          <Icon name="code" size={14} />
        </i>
      </div>
    </div>
  );
}

function useNarrow() {
  const [n, setN] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const set = () => setN(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);
  return n;
}
