import type { CSSProperties, ReactNode } from "react";
import type { Dictionary } from "@/utils/getDictionary";
import { Glyph } from "../icons";
import TasksMotion from "./TasksMotion";
import "./tasks.css";

type T = Dictionary["finardsLite"]["product"]["tasks"];


/*
 * Symmetry-style "task list" block rebuilt in HTML. Each scene is drawn on a flat
 * plane projected with one shared affine matrix (.sy-tasks-iso), so the numbers
 * below are plane px: x runs up-right, y runs down-right, origin = art top-left.
 * Layer nesting mirrors the reference: parallax plane > float > entrance layer.
 */

const css = (o: Record<string, string | number>) => o as CSSProperties;
const px = (n: number) => `${n}px`;
/* Inter: baseline sits 0.969em below the top of a 1.21em line box. */
const top = (baseline: number, size: number) => baseline - 0.969 * size;
/* Screen-down extrusion of h px, expressed in plane px. */
const side = (h: number, c: string) => `${-0.449 * h}px ${0.45 * h}px 0 ${c}, ${-0.898 * h}px ${0.9 * h}px 0 ${c}`;

function split(text: string): [string, string] {
  const words = text.split(" ");
  let best = 1;
  let bestD = Infinity;
  for (let i = 1; i < words.length; i++) {
    const d = Math.abs(words.slice(0, i).join(" ").length - text.length * 0.54);
    if (d < bestD) {
      bestD = d;
      best = i;
    }
  }
  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/* parallax plane > optional float */
function Layer({ pb, fy, fph, lead, children }: { pb: number; fy?: number; fph?: number; lead?: boolean; children: ReactNode }) {
  return (
    <div className="sy-tasks-layer sy-tasks-par" style={css({ "--pb": px(pb) })}>
      {fy !== undefined ? (
        <div className={`sy-tasks-layer sy-tasks-float${lead ? " sy-tasks-lead" : ""}`} style={css({ "--fy": px(fy), "--fph": `${fph ?? 0}s` })}>
          {children}
        </div>
      ) : (
        <div className="sy-tasks-layer">{children}</div>
      )}
    </div>
  );
}

type Anim = { od?: number; odl: number; td?: number; tdl?: number; t0?: string; o?: string; oe?: boolean };
/* One "image" of the reference: a full-size layer with its own entrance. */
function Item({ a, children }: { a: Anim; children: ReactNode }) {
  return (
    <div
      className={`sy-tasks-layer sy-tasks-in${a.oe ? " oe" : ""}${a.td ? " tf" : ""}`}
      style={css({
        "--od": `${a.od ?? 400}ms`,
        "--odl": `${a.odl}ms`,
        "--td": `${a.td ?? 0}ms`,
        "--tdl": `${a.tdl ?? a.odl}ms`,
        "--t0": a.t0 ?? "none",
        ...(a.o ? { transformOrigin: a.o } : {}),
      })}
    >
      <div className="sy-tasks-iso">{children}</div>
    </div>
  );
}

function Box({ x, y, w, h, className = "", style, children }: { x: number; y: number; w?: number; h?: number; className?: string; style?: CSSProperties; children?: ReactNode }) {
  return (
    <div className={`sy-tasks-abs ${className}`} style={{ left: x, top: y, width: w, height: h, ...style }}>
      {children}
    </div>
  );
}

function Txt({ x, b, s, w = 500, c, right, children }: { x: number; b: number; s: number; w?: number; c?: string; right?: boolean; children: ReactNode }) {
  return (
    <span className="sy-tasks-txt" style={{ [right ? "right" : "left"]: x, top: top(b, s), fontSize: s, fontWeight: w, color: c }}>
      {children}
    </span>
  );
}

function Bars() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="1" y="8.5" width="3" height="4.5" rx="1.5" fill="#b45309" />
      <rect x="5.5" y="5" width="3" height="8" rx="1.5" fill="#b45309" />
      <rect x="10" y="1.5" width="3" height="11.5" rx="1.5" fill="#b45309" />
    </svg>
  );
}

function Icon({ d, color, size = 16, sw = 1.6 }: { d: string; color: string; size?: number; sw?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const FOLDER = "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z";
const CAL = "M4 6h16v14H4z M4 10h16 M8 3v5 M16 3v5";
const CLOCK = "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7v5l3 2";
const TRASH = "M4 7h16 M9 7V4h6v3 M6 7l1 13h10l1-13 M10 11v6 M14 11v6";
const CHECK = "M5 12.5l4.5 4.5L19 7.5";

type Tone = "gray" | "violet" | "cyan";
function Chip({ tone = "gray", tile, children, h = 28.6, fs = 16, gap = 8.25, pr = 11.5 }: { tone?: Tone; tile: ReactNode; children: ReactNode; h?: number; fs?: number; gap?: number; pr?: number }) {
  return (
    <span className={`sy-tasks-chip ${tone}`} style={{ height: h, fontSize: fs, gap, paddingRight: pr }}>
      <i style={{ width: h - 4.5, height: h - 4.5 }}>{tile}</i>
      <span className="sy-tasks-chip-t">{children}</span>
    </span>
  );
}

/* Task row: title + chips, the unit shared by cards 1–3. */
function TaskBody({ title, chips }: { title: string; chips: ReactNode }) {
  return (
    <>
      <Txt x={15} b={28.6} s={18}>
        {title}
      </Txt>
      <div className="sy-tasks-chips" style={{ left: 14.3, right: 14.3, top: 45.6 }}>
        <span className="sy-tasks-prio" style={{ width: 29, height: 28.6 }}>
          <Bars />
        </span>
        {chips}
      </div>
    </>
  );
}

function Slab({ x, y, w, h, r = 20, bg = "#fff", border, sideH, sideC, className = "", children }: { x: number; y: number; w: number; h: number; r?: number; bg?: string; border?: string; sideH?: number; sideC?: string; className?: string; children?: ReactNode }) {
  const sh = [border ? `inset 0 0 0 1px ${border}` : "", sideH && sideC ? side(sideH, sideC) : ""].filter(Boolean).join(", ");
  return (
    <Box x={x} y={y} w={w} h={h} className={`sy-tasks-slab ${className}`} style={{ borderRadius: r, background: bg, boxShadow: sh || undefined }}>
      {children}
    </Box>
  );
}

function Shadow({ x, y, w, h, r = 20, c, blur }: { x: number; y: number; w: number; h: number; r?: number; c: string; blur: number }) {
  return <Box x={x} y={y} w={w} h={h} style={{ borderRadius: r, background: c, filter: `blur(${blur}px)` }} />;
}

/* Grid lines in plane space, revealed by the reference's clip-path wipes. */
function Grid({ c }: { c: string }) {
  return (
    <>
      <div className="sy-tasks-layer sy-tasks-grid sy-tasks-gy">
        <div className="sy-tasks-iso">
          <Box x={-1000} y={-200} w={2000} h={1400} className="sy-tasks-gl u" style={css({ "--gc": c })} />
        </div>
      </div>
      <div className="sy-tasks-layer sy-tasks-grid sy-tasks-gx">
        <div className="sy-tasks-iso">
          <Box x={-1000} y={-200} w={2000} h={1400} className="sy-tasks-gl v" style={css({ "--gc": c })} />
        </div>
      </div>
    </>
  );
}

function Copy({ title, body }: { title: string; body: string }) {
  const [l1, l2] = split(body);
  return (
    <div className="sy-tasks-copy">
      <h3 className="sy-tasks-title">
        <span className="sy-tasks-clip">
          <span className="sy-tasks-line">{title}</span>
        </span>
      </h3>
      <p className="sy-tasks-body">
        <span className="sy-tasks-bl" style={css({ "--i": 0 })}>
          {l1}{" "}
        </span>
        <span className="sy-tasks-bl" style={css({ "--i": 1 })}>
          {l2}
        </span>
      </p>
    </div>
  );
}

function Card({ k, bg, ink, base, title, body, children }: { k: number; bg: string; ink: number; base: number; title: string; body: string; children: ReactNode }) {
  return (
    <li className="sy-tasks-card" data-k={k} style={css({ "--ink-y": ink, "--tl-base": `${base}ms` })}>
      <div className="sy-tasks-face" style={{ background: bg }}>
        <div className="sy-tasks-art" aria-hidden="true">
          {children}
        </div>
        <Copy title={title} body={body} />
      </div>
    </li>
  );
}

/* ---------- card 1: invoice lands with context ---------- */
function Scene1({ c }: { c: T["c1"] }) {
  const cx = -383.2;
  const cy = 579;
  const tx = -345.6;
  const ty = 464.4;
  return (
    <>
      <Grid c="rgba(46,70,90,.085)" />
      <Layer pb={8} fy={-2} fph={1.6}>
        <Item a={{ od: 350, odl: 1020, td: 1100, t0: "translate(-63.09px,-42.37px)" }}>
          <Slab x={cx} y={cy} w={397.8} h={170.7} r={18} bg="#f1f9fc" border="#a9c5d4" sideH={3.5} sideC="#d7e5eb">
            <Txt x={15} b={29} s={18}>
              {c.ctx}
            </Txt>
          </Slab>
        </Item>
        {c.ctxItems.map((it, i) => (
          <Item key={it} a={{ od: 400, odl: 1420 + i * 90, td: 800, t0: "translate(-11.62px,-7.81px)" }}>
            <Box x={cx} y={cy} w={397.8} h={170.7}>
              <Txt x={15} b={60 + i * 30.75} s={14} w={400} c="rgba(46,41,38,.86)">
                {it}
              </Txt>
              <Txt x={15.6} b={60 + i * 30.75} s={14} right>
                {c.sources[i]}
              </Txt>
            </Box>
          </Item>
        ))}
      </Layer>
      <Layer pb={8}>
        <Item a={{ od: 1050, odl: 520, oe: true }}>
          <Shadow x={tx - 6} y={ty + 16} w={397} h={80} c="rgba(28,52,74,.17)" blur={9} />
        </Item>
      </Layer>
      <Layer pb={14} fy={-4} fph={0} lead>
        <Item a={{ od: 400, odl: 520, td: 1050, t0: "translate(0px,-44px)" }}>
          <Slab x={tx} y={ty} w={397.3} h={86.1} border="#bbd1dd" sideH={7} sideC="#c6d2d8">
            <TaskBody
              title={c.main}
              chips={
                <>
                  <Chip tile={<Glyph name="store" color="#004d77" size={15} />}>{c.meta}</Chip>
                  <Chip tone="violet" tile={<Icon d={FOLDER} color="#8b5cf6" />}>
                    {c.tag}
                  </Chip>
                </>
              }
            />
          </Slab>
        </Item>
      </Layer>
    </>
  );
}

/* ---------- card 2: low stock, already sorted ---------- */
function Row({ name, left, branch, extra, tone = "violet" }: { name: string; left: string; branch: string; extra?: ReactNode; tone?: Tone }) {
  return (
    <Box x={0} y={0} w={760} h={88}>
      <TaskBody
        title={name}
        chips={
          <>
            <Chip tile={<Glyph name="box" color="#1f8a5b" size={15} />}>{left}</Chip>
            <Chip tone={tone} tile={<Glyph name="store" color={tone === "cyan" ? "#0ea5e9" : "#8b5cf6"} size={15} />}>
              {branch}
            </Chip>
            {extra}
          </>
        }
      />
    </Box>
  );
}

function Scene2({ c }: { c: T["c2"] }) {
  const lx = -385.6;
  const ly = 472.9;
  const rowA = { od: 350, td: 850, t0: "translate(-21.58px,-14.5px)" };
  const meta = c.headMeta.match(/^(\d+)(.*)$/);
  return (
    <>
      <Grid c="rgba(40,80,46,.08)" />
      <Layer pb={8}>
        <Item a={{ od: 350, odl: 620, td: 800, t0: "translateY(12px)" }}>
          <Box x={-386} y={419.5} w={34} h={34} className="sy-tasks-new">
            <Glyph name="box" color="#2f9e44" size={18} />
          </Box>
          <Txt x={-341.5} b={436} s={18}>
            {c.head}
          </Txt>
          <Txt x={-341.5} b={450.5} s={13} w={400} c="rgba(46,41,38,.62)">
            {meta ? (
              <>
                <b className="sy-tasks-num">{meta[1]}</b>
                {meta[2]}
              </>
            ) : (
              c.headMeta
            )}
          </Txt>
        </Item>
        <Item a={{ od: 400, odl: 500, td: 1000, t0: "translateY(-30px)" }}>
          <Slab x={lx} y={ly} w={760} h={820} sideH={5} sideC="#cae3cc" className="sy-tasks-list" />
        </Item>
        <Item a={{ ...rowA, odl: 780 }}>
          <Box x={lx} y={ly}>
            <Row
              name={c.rows[0][0]}
              left={c.rows[0][1]}
              branch={c.rows[0][2]}
              extra={<Chip tile={<Glyph name="truck" color="#2e2926" size={15} />}>{c.reorder}</Chip>}
            />
          </Box>
        </Item>
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Item key={i} a={{ ...rowA, odl: 780 + i * 75 }}>
            <Box x={lx} y={ly + i * 88}>
              {i === 2 || i === 3 ? <Row name={c.rows[i][0]} left={c.rows[i][1]} branch={c.rows[i][2]} tone="cyan" /> : null}
              <Box x={0} y={0} w={760} h={1} className="sy-tasks-sep" />
            </Box>
          </Item>
        ))}
        <Item a={{ od: 1150, odl: 1650, oe: true }}>
          <Shadow x={-372} y={540} w={520} h={110} r={30} c="rgba(46,140,60,.16)" blur={18} />
        </Item>
      </Layer>
      <Layer pb={16} fy={-5} fph={4.5} lead>
        <div className="sy-tasks-layer sy-tasks-in2" style={css({ "--t0": "translate(-14.902px,38.981px)" })}>
          <Item a={{ ...rowA, odl: 855 }}>
            <Slab x={-340.6} y={534.7} w={542.1} h={86.2} border="#b4d8ba" sideH={7} sideC="#c5e0c8">
              <TaskBody
                title={c.rows[1][0]}
                chips={
                  <>
                    <Chip tile={<Glyph name="box" color="#1f8a5b" size={15} />}>{c.rows[1][1]}</Chip>
                    <Chip tone="cyan" tile={<Glyph name="store" color="#0ea5e9" size={15} />}>
                      {c.rows[1][2]}
                    </Chip>
                  </>
                }
              />
            </Slab>
          </Item>
        </div>
      </Layer>
    </>
  );
}

/* ---------- card 3: ledgers update themselves ---------- */
function Pill({ x, y, w, h, bg, border, sideC, dot, text, color }: { x: number; y: number; w: number; h: number; bg: string; border: string; sideC: string; dot: ReactNode; text: string; color: string }) {
  return (
    <Slab x={x} y={y} w={w} h={h} r={h / 2} bg={bg} border={border} sideH={6} sideC={sideC}>
      <Box x={14.5} y={(h - 24) / 2} w={24} h={24} className="sy-tasks-dot" style={{ background: sideC }}>
        {dot}
      </Box>
      <Txt x={51.5} b={h / 2 + 7} s={19.5} c={color}>
        {text}
      </Txt>
    </Slab>
  );
}

function Scene3({ c }: { c: T["c3"] }) {
  const tasks = [
    { x: -407.4, y: 474.6, d: 500, ...c.tasks[0] },
    { x: -311.4, y: 595.2, d: 640, ...c.tasks[1] },
  ];
  return (
    <>
      <Grid c="rgba(110,80,20,.085)" />
      <Layer pb={8}>
        {tasks.map((t) => (
          <Item key={t.title} a={{ od: 400, odl: t.d, td: 1050, t0: "translate(-36.61px,24.41px)" }}>
            <Slab x={t.x} y={t.y} w={397.2} h={86.1} border="#e2d8c2" sideH={7} sideC="#cbc0a7">
              <TaskBody
                title={t.title}
                chips={
                  <>
                    <Chip tile={<Glyph name="receipt" color="#004d77" size={15} />}>{t.who}</Chip>
                    <Chip tone="violet" tile={<Icon d={FOLDER} color="#8b5cf6" />}>
                      {t.tag}
                    </Chip>
                  </>
                }
              />
            </Slab>
          </Item>
        ))}
        <Item a={{ od: 950, odl: 1140, oe: true }}>
          <Shadow x={-392} y={436} w={373} h={64} r={32} c="rgba(90,66,20,.22)" blur={14} />
        </Item>
      </Layer>
      <Layer pb={14} fy={-4} fph={0} lead>
        <Item a={{ od: 350, odl: 1140, td: 950, t0: "translateY(24px) scale(.96)", o: "25px 444.57px" }}>
          <Pill
            x={-382.5}
            y={416}
            w={373.5}
            h={58}
            bg="#d9eedb"
            border="#33a540"
            sideC="#40aa4a"
            color="#1f5424"
            text={c.chips[0]}
            dot={<Icon d={CHECK} color="#fff" size={14} sw={2.6} />}
          />
        </Item>
      </Layer>
      <Layer pb={8}>
        <Item a={{ od: 950, odl: 1320, oe: true }}>
          <Shadow x={-287} y={557} w={354} h={62} r={31} c="rgba(90,66,20,.2)" blur={14} />
        </Item>
      </Layer>
      <Layer pb={14} fy={-4} fph={2.3} lead>
        <Item a={{ od: 350, odl: 1320, td: 950, t0: "translateY(24px) scale(.96)", o: "212px 453.58px" }}>
          <Pill x={-277.6} y={536.4} w={354.4} h={57.3} bg="#fff9ed" border="#ffc643" sideC="#f9c443" color="#7c6021" text={c.chips[1]} dot={null} />
        </Item>
      </Layer>
    </>
  );
}

/* ---------- card 4: approval focus card ---------- */
function Focus({ c }: { c: T["c4"] }) {
  const k1 = c.approve.slice(0, 1).toUpperCase();
  const k2 = c.hold.slice(0, 1).toUpperCase();
  return (
    <>
      <Box x={24} y={21.5} w={24} h={24} className="sy-tasks-prio">
        <Bars />
      </Box>
      <Txt x={56} b={40.7} s={13}>
        {c.kicker}
      </Txt>
      <Txt x={24} b={85.2} s={20}>
        {c.main}
      </Txt>
      <span className="sy-tasks-txt sy-tasks-detail" style={{ left: 24, top: 100.06 }}>
        {c.detail}
      </span>
      <div className="sy-tasks-chips" style={{ left: 24, top: 204.2, gap: 5 }}>
        <Chip h={24} fs={13} gap={7} pr={9} tile={<Glyph name="people" color="#004d77" size={13} />}>
          {c.who}
        </Chip>
        <Chip h={24} fs={13} gap={7} pr={9} tone="violet" tile={<Icon d={FOLDER} color="#8b5cf6" size={13} />}>
          {c.project}
        </Chip>
        <Chip h={24} fs={13} gap={7} pr={9} tile={<Icon d={CAL} color="#2e2926" size={13} />}>
          {c.due}
        </Chip>
      </div>
      <Box x={24} y={244.2} w={600} h={1} className="sy-tasks-sep" />
      <div className="sy-tasks-btns" style={{ left: 24, top: 262.2 }}>
        <span className="sy-tasks-btn ok" style={{ width: 179.5 }}>
          <Icon d={CHECK} color="#14532d" size={17} sw={2} />
          {c.approve}
          <kbd>{k1}</kbd>
        </span>
        <span className="sy-tasks-btn">
          <Icon d={CLOCK} color="#2e2926" size={17} sw={1.8} />
          {c.hold}
          <kbd className="g">{k2}</kbd>
        </span>
        <span className="sy-tasks-btn">
          <Icon d={TRASH} color="#2e2926" size={17} sw={1.8} />
          {c.reject}
        </span>
      </div>
    </>
  );
}

function Scene4({ c }: { c: T["c4"] }) {
  const tf = "translate(75.832px,21.99px) scale(.9)";
  return (
    <>
      <Grid c="rgba(46,70,90,.085)" />
      <Layer pb={6} fy={-2} fph={5.7}>
        <Item a={{ od: 400, odl: 500, td: 900, t0: tf, o: "169px 481.08px" }}>
          <Slab x={-328.8} y={535.2} w={444.5} h={260.5} r={17} bg="#e9f5fb" border="#c6d1d7" sideH={5} sideC="#c7d3d9">
            <div className="sy-tasks-ghost" style={{ transform: "scale(.809)" }}>
              <Focus c={c} />
            </div>
          </Slab>
        </Item>
      </Layer>
      <Layer pb={10} fy={-3} fph={5.1}>
        <Item a={{ od: 100, odl: 1094, td: 900, tdl: 1194, t0: tf, o: "93.17px 459.09px" }}>
          <Slab x={-354.7} y={470.1} w={494.2} h={288.4} r={18} bg="#eef6f9" border="#c6d1d7" sideH={6} sideC="#c7d3d9">
            <div className="sy-tasks-ghost" style={{ transform: "scale(.899)" }}>
              <Focus c={c} />
            </div>
          </Slab>
        </Item>
        <Item a={{ od: 800, odl: 1988, oe: true }}>
          <Shadow x={-388} y={418} w={548} h={312} r={22} c="rgba(28,52,74,.15)" blur={14} />
        </Item>
      </Layer>
      <Layer pb={14} fy={-4} fph={4.5} lead>
        <Item a={{ od: 100, odl: 1788, td: 900, tdl: 1888, t0: "translate(82.359px,25.91px) scale(.9)", o: "10.81px 433.18px" }}>
          <Slab x={-381} y={397.3} w={549.3} h={320.3} r={20} border="#cedde6" sideH={7} sideC="#c7d3d9">
            <Focus c={c} />
          </Slab>
        </Item>
      </Layer>
    </>
  );
}

export default function Tasks({ t }: { t: T }) {
  return (
    <section id="modules" className="fp-sec sy-tasks" data-sy-tasks="">
      <h2 className="sy-tasks-heading">
        <span className="sy-tasks-hclip">
          <span className="sy-tasks-hline">{t.heading}</span>
        </span>
      </h2>
      <ul className="sy-tasks-tiles">
        <Card k={0} bg="#E8F3FA" ink={231} base={0} title={t.c1.title} body={t.c1.body}>
          <Scene1 c={t.c1} />
        </Card>
        <Card k={1} bg="#E6F3E7" ink={163} base={120} title={t.c2.title} body={t.c2.body}>
          <Scene2 c={t.c2} />
        </Card>
        <Card k={2} bg="#FCF1D8" ink={240} base={120} title={t.c3.title} body={t.c3.body}>
          <Scene3 c={t.c3} />
        </Card>
        <Card k={3} bg="#E8F3FA" ink={128} base={240} title={t.c4.title} body={t.c4.body}>
          <Scene4 c={t.c4} />
        </Card>
      </ul>
      <TasksMotion />
    </section>
  );
}
