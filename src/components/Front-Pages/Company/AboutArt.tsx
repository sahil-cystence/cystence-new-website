import type { CSSProperties, ReactNode } from "react";

/* Scenes for the About page, in the Cystence palette. Everything is drawn here from a small kit: a jointed
   figure, desks, papers, plants and icon tiles, in front of backdrops made from the four brand shapes
   (arch, leaf, square, circle). Each scene fills its card, so it looks the same in light and dark.
   Coordinates: x to the right, y down, the floor starts at y = 0. */

const INK = "#0b2230", NAVY = "#002233", BLUE = "#004d77", SKY = "#6aa9cf", PALE = "#dceaf3", SUN = "#f5b800", RED = "#d9583b", GREEN = "#1f8a5b", WHITE = "#ffffff", KRAFT = "#d9a767";
const SKIN = ["#f0c39a", "#d79c6b", "#b67746", "#8a5633"];

type P = [number, number];
const add = (a: P, b: P): P => [a[0] + b[0], a[1] + b[1]];
/** Smooth line a-c that passes through b (elbow, knee). */
const bend = ([a, b, c]: [P, P, P]) => `M${a[0]} ${a[1]} Q${2 * b[0] - (a[0] + c[0]) / 2} ${2 * b[1] - (a[1] + c[1]) / 2} ${c[0]} ${c[1]}`;
const at = (x: number, y: number, r = 0, s = 1) => `translate(${x} ${y}) rotate(${r}) scale(${s})`;
const delay = (i: number) => ({ "--i": i }) as CSSProperties;

function Sleeve({ d, w = 13, fill = WHITE }: { d: string; w?: number; fill?: string }) {
  return (
    <>
      <path d={d} stroke={INK} strokeWidth={w} />
      <path d={d} stroke={fill} strokeWidth={w - 4.6} />
    </>
  );
}

type Hair = "mop" | "side" | "curly" | "scarf" | "long";
type Look = { hair?: Hair; look?: number; tilt?: number; moustache?: boolean; beard?: boolean; glasses?: boolean; mouth?: "smile" | "flat" | "open"; up?: boolean };

type Paint = { skin?: number; shirt?: string; pants?: string; hairC?: string };

const HAIR: Record<Hair, string> = {
  mop: "M-18 0C-25-14-20-27-9-28C-4-36 8-35 12-29C23-29 26-14 18-1C17-8 14-13 9-15C3-9-8-9-12-14C-15-10-16-5-18 0Z",
  side: "M-18 1C-22-14-17-28 0-29C15-32 24-20 18 0C17-6 16-11 12-15C0-10-8-13-13-17C-16-11-16-5-18 1Z",
  curly: "M-18 2C-27-2-27-12-20-15C-23-25-12-32-6-28C-2-36 10-35 12-28C21-30 26-20 21-14C27-9 23 0 18 1C18-6 15-11 10-13C5-8-6-8-11-13C-15-9-16-4-18 2Z",
  long: "M-17 20C-27 14-24-26-2-29C22-31 25 8 18 20C15 12 18-4 10-14C2-9-7-9-12-13C-17-4-13 12-17 20Z",
  scarf: "M-21 25C-30 8-28-29 0-31C27-31 29 6 23 24C17 30 8 27 6 22C15 14 17-4 11-14C3-20-6-20-12-13C-17-3-14 13-6 21C-9 28-15 31-21 25Z",
};

function Head({ x, y, hair = "mop", look = 0, tilt = 0, moustache, beard, glasses, mouth = "smile", up, skin = 0, hairC = "#1d1a1c" }: Look & Paint & { x: number; y: number }) {
  const f = look * 5;
  const ey = up ? -5 : -1;
  const n = look < 0 ? -1 : 1;
  return (
    <g transform={at(x, y, tilt)}>
      <path d="M-5 14V28M5 14V28" stroke={INK} strokeWidth="2.5" />
      <path d="M-5 15H5V29H-5Z" fill={SKIN[skin]} />
      <path d="M-16-6C-17 10-10 21 0 21C10 21 17 10 16-6C15-22-15-22-16-6Z" fill={SKIN[skin]} stroke={INK} strokeWidth="2.6" />
      {beard ? <path d="M-16 0C-16 14-9 23 0 23C9 23 16 14 16 0C13 7 9 8 5 7H-5C-9 8-13 7-16 0Z" fill={hairC} /> : null}
      <g opacity=".35" fill={RED}><circle cx={-10 + f} cy="7" r="3.4" /><circle cx={10 + f} cy="7" r="3.4" /></g>
      <path d={HAIR[hair]} fill={hairC} stroke={INK} strokeWidth="1.6" />
      <g className="at-eyes">
        <circle cx={-6 + f} cy={ey} r="1.8" fill={INK} />
        <circle cx={6 + f} cy={ey} r="1.8" fill={INK} />
      </g>
      <path d={`M${-9 + f} ${ey - 6}q3-2 6 0M${3 + f} ${ey - 6}q3-2 6 0`} stroke={INK} strokeWidth="1.8" />
      <path d={`M${f} ${ey + 1}l${3 * n} 6l${-3 * n} 1`} stroke={INK} strokeWidth="1.7" />
      {glasses ? <path d={`M${-11 + f} ${ey}a5 5 0 1 0 10 0a5 5 0 1 0-10 0M${1 + f} ${ey}a5 5 0 1 0 10 0a5 5 0 1 0-10 0M${-1 + f} ${ey}h2`} stroke={INK} strokeWidth="1.6" /> : null}
      {moustache ? <path d={`M${-8 + f} 11Q${-4 + f} 7 ${f} 9Q${4 + f} 7 ${8 + f} 11Q${4 + f} 13 ${f} 11Q${-4 + f} 13 ${-8 + f} 11Z`} fill={INK} /> : null}
      {mouth === "open" ? (
        <ellipse cx={f} cy="14" rx="3.4" ry="3" fill={beard ? WHITE : INK} />
      ) : (
        <path d={mouth === "smile" ? `M${-5 + f} 13q5 4 10 0` : `M${-4 + f} 14.5h7`} stroke={beard ? WHITE : INK} strokeWidth="1.8" />
      )}
    </g>
  );
}

type Limb = [P, P]; // joint, end; relative to the figure's origin
type FigProps = Look & Paint & {
  x: number;
  y?: number;
  hip?: P;
  chest?: P;
  head?: P;
  legs: [Limb, Limb];
  arms: [Limb, Limb]; // back arm, front arm
  top?: "shirt" | "vest" | "kurta" | "tee";
  wave?: boolean; // the front arm waves
  toe?: [number, number]; // direction of each shoe
};

/** Jointed figure. Default is a standing adult about 200 units tall. */
function Fig({ x, y = 0, hip = [0, -84], chest = [0, -140], head, legs, arms, top = "shirt", wave, toe = [1, 1], skin = 0, shirt = WHITE, pants = NAVY, ...look }: FigProps) {
  const h = head ?? add(chest, [0, -37]);
  const fill = top === "vest" ? NAVY : shirt;
  const arm = (a: Limb, side: number) => {
    const s = add(chest, [side * 14, 3]);
    return (
      <>
        <Sleeve d={bend([s, a[0], a[1]])} fill={shirt} />
        <circle cx={a[1][0]} cy={a[1][1]} r="5.4" fill={SKIN[skin]} stroke={INK} strokeWidth="2.4" />
      </>
    );
  };
  const [cx, cy] = chest;
  const [hx, hy] = hip;
  return (
    <g transform={at(x, y)}>
      {arm(arms[0], -1)}
      {legs.map((l, i) => (
        <g key={i}>
          <Sleeve d={bend([add(hip, [i ? 6 : -6, 0]), l[0], l[1]])} w={17} fill={pants} />
          <path d={`M${l[1][0] - 5 * toe[i]} ${l[1][1] + 5}h${19 * toe[i]}q${-1 * toe[i]}-9 ${-12 * toe[i]}-9h${-7 * toe[i]}z`} fill={INK} stroke={INK} strokeWidth="2" />
        </g>
      ))}
      {top === "kurta" ? (
        <path d={`M${cx - 18} ${cy + 4}Q${cx} ${cy - 13} ${cx + 18} ${cy + 4}L${hx + 25} ${hy + 40}Q${hx} ${hy + 47} ${hx - 25} ${hy + 40}Z`} fill={fill} stroke={INK} strokeWidth="2.6" />
      ) : (
        <path d={`M${cx - 19} ${cy + 6}Q${cx} ${cy - 14} ${cx + 19} ${cy + 6}L${hx + 15} ${hy + 5}Q${hx} ${hy + 9} ${hx - 15} ${hy + 5}Z`} fill={fill} stroke={INK} strokeWidth="2.6" />
      )}
      {top === "kurta" ? <path d={`M${cx} ${cy - 2}V${cy + 34}M${cx - 4} ${cy + 8}h.1M${cx - 4} ${cy + 19}h.1`} stroke={INK} strokeWidth="2" /> : null}
      {top === "vest" ? <path d={`M${cx - 7} ${cy - 5}L${cx} ${cy + 20}L${cx + 7} ${cy - 5}Z`} fill={shirt} /> : null}
      <Head x={h[0]} y={h[1]} skin={skin} {...look} />
      <g className={wave ? "at-wave" : undefined} style={wave ? { transformOrigin: `${cx + 14}px ${cy + 3}px` } : undefined}>{arm(arms[1], 1)}</g>
    </g>
  );
}


function Paper({ x, y, r = 0, s = 1, i = 0, still }: { x: number; y: number; r?: number; s?: number; i?: number; still?: boolean }) {
  return (
    <g transform={at(x, y, r, s)}>
      <g className={still ? undefined : "at-float"} style={delay(i)}>
        <path d="M-15-20H7L15-12V20H-15Z" fill={WHITE} stroke={INK} strokeWidth="2.4" />
        <path d="M7-20V-12H15M-8-8H4M-8 0H8M-8 8H8" stroke={INK} strokeWidth="2" />
      </g>
    </g>
  );
}

const ICONS: Record<string, ReactNode> = {
  chart: <path d="M-9 9V1M-1 9V-8M7 9V-3" />,
  box: <path d="M-10-5L0-10L10-5V6L0 11L-10 6ZM-10-5L0 0L10-5M0 0V11" />,
  rs: <text className="at-ico-t" y="6">Rs</text>,
  qr: <path d="M-9-9h6v6h-6zM3-9h6v6h-6zM-9 3h6v6h-6zM3 3h2M8 3v2M4 9h5" />,
  person: <path d="M0-1a4.5 4.5 0 1 0 0-9a4.5 4.5 0 0 0 0 9zM-9 10c1-8 17-8 18 0" />,
  check: <path d="M-8 1L-2 7L9-6" />,
  bill: <path d="M-7-10H7V10L3 7L0 10L-3 7L-7 10ZM-3-4H3M-3 1H3" />,
  book: <path d="M0-7C-4-10-8-9-10-8V8C-8 7-4 6 0 9C4 6 8 7 10 8V-8C8-9 4-10 0-7ZM0-7V9" />,
  lock: <path d="M-8-1H8V10H-8ZM-5-1V-5a5 5 0 0 1 10 0V-1M0 4v2" />,
  bank: <path d="M-10-3L0-10L10-3ZM-7 0V7M0 0V7M7 0V7M-10 10H10" />,
};
function Tile({ x, y, r = 0, icon, i = 0, c = WHITE, s = 1 }: { x: number; y: number; r?: number; icon: string; i?: number; c?: string; s?: number }) {
  return (
    <g transform={at(x, y, r, s)}>
      <g className="at-float" style={delay(i)}>
        <rect x="-19" y="-19" width="38" height="38" rx="10" fill={c} stroke={INK} strokeWidth="2.2" />
        <g className={c === WHITE || c === SUN ? undefined : "at-inv"} stroke={c === WHITE || c === SUN ? INK : WHITE} strokeWidth="2.2">{ICONS[icon]}</g>
      </g>
    </g>
  );
}

function Laptop({ x, y, flip = 1 }: { x: number; y: number; flip?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip} 1)`}>
      <path d="M0 0H-34M0 0L12-32H-20L-32 0" fill={SKY} stroke={INK} strokeWidth="2.6" />
      <circle cx="-10" cy="-16" r="3" fill={SUN} stroke={INK} strokeWidth="1.6" />
    </g>
  );
}
function Desk({ x, w, h = 72 }: { x: number; w: number; h?: number }) {
  return (
    <g>
      <path d={`M${x + 10} ${-h}V0M${x + w - 10} ${-h}V0`} stroke={INK} strokeWidth="5" />
      <rect x={x - 4} y={-h - 4} width={w + 8} height="9" rx="3" fill={KRAFT} stroke={INK} strokeWidth="2.4" />
    </g>
  );
}
const Stool = ({ x }: { x: number }) => (
  <g>
    <path d={`M${x - 17}-50H${x + 17}`} stroke={BLUE} strokeWidth="9" />
    <path d={`M${x}-48V-10M${x - 16}-3Q${x}-16 ${x + 16}-3`} stroke={INK} strokeWidth="3" />
  </g>
);
/** Pile of bound registers, n books high, its base on y. */
function Registers({ x, y = 0, n, w = 60 }: { x: number; y?: number; n: number; w?: number }) {
  return (
    <g transform={at(x, y)}>
      {Array.from({ length: n }, (_, i) => {
        const dx = [0, 5, -4, 3, -6, 2, 6, -2][i % 8];
        const c = [RED, BLUE, SUN, RED, SKY][i % 5];
        return (
          <g key={i} transform={at(dx, -i * 15)}>
            <rect x={-w / 2} y="-15" width={w} height="15" rx="2" fill={c} stroke={INK} strokeWidth="2.4" />
            <rect x={-w / 2 + 12} y="-11" width={w - 30} height="7" fill={WHITE} stroke={INK} strokeWidth="1.4" />
          </g>
        );
      })}
    </g>
  );
}
const Rays = ({ x, y, r, n = 12, from = 180, to = 360, len = 20 }: { x: number; y: number; r: number; n?: number; from?: number; to?: number; len?: number }) => (
  <g className="at-rays">
    {Array.from({ length: n }, (_, i) => {
      const a = ((from + ((to - from) * i) / (n - 1)) * Math.PI) / 180;
      const p = (k: number) => `${(x + Math.cos(a) * k).toFixed(1)} ${(y + Math.sin(a) * k).toFixed(1)}`;
      return <path key={i} d={`M${p(r)}L${p(r + len)}`} stroke={INK} strokeWidth="2.4" style={delay(i)} />;
    })}
  </g>
);
const Label = ({ x, y, children, c = INK }: { x: number; y: number; children: ReactNode; c?: string }) => <text className="at-label" fill={c} x={x} y={y}>{children}</text>;

/** Cystence mark, same strokes as the logo. */
const Mark = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(-590 -630)`} strokeWidth="78" stroke={NAVY}>
    <path d="M758.8 367.8 A262 262 0 1 0 543.4 840.6M709.6 836.2 A262 262 0 0 0 867.7 675.3M505 470 L632 640 L632 908" />
    <path d="M632 640 L872 352" stroke={SUN} />
  </g>
);

/* Backdrop: wall and floor to the edges of the card. */
const H = 330;
const Room = ({ wall, floor, h = H, children }: { wall: string; floor: string; h?: number; children?: ReactNode }) => (
  <>
    <path d={`M0 ${-h}H480V0H0Z`} fill={wall} />
    {children}
    <path d="M0 0H480V40H0Z" fill={floor} />
    <path d="M0 0H480" stroke={INK} strokeWidth="2.6" />
  </>
);
function Plant({ x, s = 1, pot = SUN }: { x: number; s?: number; pot?: string }) {
  return (
    <g transform={at(x, 0, 0, s)} stroke={INK} strokeWidth="2.2">
      <path className="at-sway" d="M0-34C-6-60-26-70-30-92C-8-88 2-66 0-34ZM0-34C2-66 14-84 32-88C32-64 14-52 0-34ZM0-34C-8-70-4-96 4-112C16-92 10-60 0-34Z" fill={GREEN} />
      <path d="M-17-36H17L12 0H-12Z" fill={pot} />
    </g>
  );
}

const STAND: [Limb, Limb] = [[[-9, -44], [-10, -6]], [[9, -44], [10, -6]]];

export type ArtLabels = { register: string; sheet: string; portal: string; sale: string; stock: string; accounts: string; tax: string };

function Counter() {
  const goods = [RED, SUN, BLUE, WHITE, GREEN, SUN, SKY, RED, NAVY];
  return (
    <>
      <Room wall={PALE} floor="#b7d2e4"><path d="M0-330H480V-250Q440-120 300-120H0Z" fill="#c9dfec" /></Room>
      {/* awning */}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${i * 40}-330H${i * 40 + 40}V-296a20 20 0 0 1-40 0Z`} fill={i % 2 ? WHITE : SUN} stroke={INK} strokeWidth="2.4" />)}
      {/* shelves */}
      {[-206, -154].map((y, k) => (
        <g key={y} stroke={INK} strokeWidth="2.2">
          {goods.map((_, i) => k && i > 2 && i < 6 ? null : <path key={i} d={i % 3 ? `M${148 + i * 21} ${y}v${-20 - ((i * 7 + k * 5) % 14)}h16V${y}Z` : `M${148 + i * 21} ${y}v-24q0-4 4-4v-6h8v6q4 0 4 4V${y}Z`} fill={goods[(i + k * 4) % 9]} />)}
          <path d={`M140 ${y}H344`} strokeWidth="5" />
        </g>
      ))}
      <Fig x={238} top="vest" skin={2} shirt={WHITE} moustache hair="side" look={-1} legs={STAND} arms={[[[-40, -112], [-52, -92]], [[38, -112], [26, -94]]]} />
      <path d="M150-88H334V0H150Z" fill={BLUE} stroke={INK} strokeWidth="2.6" />
      <path d="M166-70H234V-16H166ZM250-70H318V-16H250Z" fill="#0a5f8f" stroke={INK} strokeWidth="2" />
      <rect x="140" y="-96" width="204" height="13" rx="4" fill={KRAFT} stroke={INK} strokeWidth="2.6" />
      <path d="M280-97V-124H320V-97Z" fill={NAVY} stroke={INK} strokeWidth="2.6" />
      <path d="M286-118h16v8h-16z" fill={SKY} />
      <path className="at-print" d="M291-124V-150H311V-124" fill={WHITE} stroke={INK} strokeWidth="2.2" />
      <Fig x={100} hair="scarf" hairC={RED} skin={1} top="kurta" shirt={RED} pants={WHITE} look={1} legs={STAND} arms={[[[-26, -108], [-14, -84]], [[42, -116], [58, -102]]]} />
      <path d="M150-99h15v-17h-15z" fill={SUN} stroke={INK} strokeWidth="2.2" />
      <Fig x={36} hair="curly" skin={3} top="shirt" shirt={SUN} pants={BLUE} look={1} legs={STAND} arms={[[[-28, -110], [-24, -80]], [[26, -108], [22, -152]]]} />
      <rect x="20" y="-172" width="11" height="20" rx="3" fill={INK} />
      <Stool x={440} />
      <Fig x={440} hip={[0, -58]} chest={[-6, -112]} glasses hair="mop" hairC="#4a2d1d" skin={0} look={-1} top="shirt" shirt={GREEN} toe={[-1, -1]} legs={[[[-34, -58], [-32, -6]], [[-26, -52], [-20, -6]]]} arms={[[[-32, -92], [-46, -84]], [[-14, -86], [-40, -80]]]} />
      <Desk x={354} w={60} />
      <Laptop x={386} y={-76} />
    </>
  );
}

function Register() {
  return (
    <>
      <Room wall="#fbe3a1" floor="#e9c25c"><circle cx="330" cy="-110" r="150" fill="#fdeebf" /></Room>
      {/* night window */}
      <path d="M196-216V-262a42 42 0 0 1 84 0V-216Z" fill={NAVY} stroke={INK} strokeWidth="3" />
      <path d="M252-276a14 14 0 1 0 8 24a16 16 0 0 1-8-24Z" fill={SUN} />
      <path d="M216-268h.1M226-240h.1M212-250h.1M268-236h.1" stroke={WHITE} strokeWidth="4" />
      <path d="M190-216H286" stroke={INK} strokeWidth="6" />
      <Registers x={66} n={15} w={76} />
      <Registers x={150} n={7} w={64} />
      <Stool x={236} />
      <Fig x={236} hip={[0, -58]} chest={[12, -110]} head={[24, -146]} tilt={14} hair="side" moustache mouth="flat" look={1} skin={2} top="kurta" shirt={SKY} pants={WHITE} legs={[[[36, -58], [34, -6]], [[42, -56], [44, -6]]]} arms={[[[34, -84], [62, -86]], [[44, -92], [78, -88]]]} />
      <Desk x={276} w={160} />
      <path d="M288-78L300-90H346L352-81L358-90H404L416-78Z" fill={WHITE} stroke={INK} strokeWidth="2.4" />
      <path className="at-write" d="M314-90L327-113" stroke={RED} strokeWidth="5" />
      {/* lamp */}
      <path d="M392-124L352-82H440Z" fill={WHITE} opacity=".55" />
      <path d="M424-78V-138L396-150" stroke={INK} strokeWidth="4" />
      <path d="M376-124L388-154H410L420-124Z" fill={BLUE} stroke={INK} strokeWidth="2.4" />
      <Registers x={396} n={3} w={48} />
      <Paper x={318} y={-210} r={-12} i={0} />
      <Paper x={376} y={-250} r={14} i={2} />
      <Paper x={440} y={-206} r={-6} i={4} />
      <path d="M206-184l-8-12M222-190l-2-14M190-172l-13-7" stroke={RED} strokeWidth="3" />
    </>
  );
}

function Triple({ l }: { l: ArtLabels }) {
  return (
    <>
      <Room wall={SKY} floor="#4a8fb8"><circle cx="240" cy="0" r="190" fill="#86bcdc" /><circle cx="240" cy="0" r="116" fill="#a4cde6" /></Room>
      <g transform={at(80, -250)}>
        <rect x="-34" y="-42" width="68" height="84" rx="5" fill={RED} stroke={INK} strokeWidth="2.6" />
        <path d="M-20-42V42" stroke={INK} strokeWidth="2.4" />
        <rect x="-10" y="-26" width="34" height="24" rx="2" fill={WHITE} stroke={INK} strokeWidth="2" />
        <path d="M-3-18H17M-3-10H11" stroke={INK} strokeWidth="2" />
      </g>
      <g transform={at(240, -250)}>
        <rect x="-46" y="-40" width="92" height="80" rx="6" fill={WHITE} stroke={INK} strokeWidth="2.6" />
        <path d="M-46-20V-34q0-6 6-6H40q6 0 6 6V-20Z" fill={GREEN} stroke={INK} strokeWidth="2.6" />
        <path d="M-46 0H46M-46 20H46M-16-20V40M16-20V40" stroke={INK} strokeWidth="1.9" />
        <rect className="at-blink" x="-15" y="1" width="30" height="18" fill={SUN} />
      </g>
      <g transform={at(400, -250)}>
        <rect x="-46" y="-38" width="92" height="64" rx="6" fill={NAVY} stroke={INK} strokeWidth="2.6" />
        <path d="M-16 42H16M0 26V42" stroke={INK} strokeWidth="4" />
        <g transform="translate(0 -6) scale(1.35)" stroke={SUN} strokeWidth="2">{ICONS.bank}</g>
      </g>
      <path className="at-dash" d="M124-250H182M294-250H344" stroke={INK} strokeWidth="3" />
      <path d="M177-257l8 7l-8 7M339-257l8 7l-8 7" stroke={INK} strokeWidth="3" />
      <Label x={80} y={-184}>{l.register}</Label>
      <Label x={240} y={-184}>{l.sheet}</Label>
      <Label x={400} y={-184}>{l.portal}</Label>
      <g transform="translate(240 0) scale(.8)">
        <Fig x={0} hair="mop" skin={1} mouth="open" top="tee" shirt={SUN} up legs={STAND} toe={[-1, 1]} arms={[[[-38, -112], [-58, -138]], [[38, -112], [58, -138]]]} />
        <path d="M-34-190q-10-8-4-18M36-190q10-8 4-18" stroke={INK} strokeWidth="3" />
      </g>
      <Paper x={92} y={-22} r={-9} still /><Paper x={130} y={-21} r={7} still /><Paper x={110} y={-54} r={-3} still /><Paper x={352} y={-21} r={-5} still /><Paper x={388} y={-22} r={12} still />
      <Plant x={440} s={0.9} />
    </>
  );
}

function Imported() {
  return (
    <>
      <Room wall="#f3e3cf" floor="#dcbf9a"><path d="M480-330V-80A250 250 0 0 1 230-330Z" fill={SKY} opacity=".55" /></Room>
      <path d="M206 0V-222L250-256H432V-32L390 0Z" fill={KRAFT} stroke={INK} strokeWidth="3" />
      <path d="M206-222L250-256H432L390-222Z" fill="#ebc48d" stroke={INK} strokeWidth="3" />
      <path d="M390 0V-222L432-256V-32Z" fill="#bd8a4b" stroke={INK} strokeWidth="3" />
      <path d="M282-222V-176L297-186L312-176V-222L352-256H324Z" fill={SUN} stroke={INK} strokeWidth="2.4" />
      <circle cx="297" cy="-112" r="37" fill={SKY} stroke={INK} strokeWidth="3" />
      <path d="M276-134q12-12 24-6q2 12-10 14q-4 14-14 12M306-104q16-6 22 2q-4 16-16 18q-10-8-6-20" fill={GREEN} stroke={INK} strokeWidth="2" />
      <path d="M230-20V-48M222-40l8-8l8 8M256-20V-48M248-40l8-8l8 8" stroke={INK} strokeWidth="3" />
      <rect x="330" y="-44" width="44" height="26" rx="3" fill={RED} stroke={INK} strokeWidth="2.2" /><path d="M338-35H366M338-27H356" stroke={WHITE} strokeWidth="2.4" />
      <g transform="translate(126 0)">
        <rect x="-48" y="-46" width="96" height="46" rx="5" fill={BLUE} stroke={INK} strokeWidth="2.6" />
        <path d="M-40-37H48V-9H-40Z" fill={WHITE} stroke={INK} strokeWidth="2" />
        <path d="M-36-30H44M-36-23H44M-36-16H44" stroke={INK} strokeWidth="1.4" opacity=".6" />
      </g>
      <Fig x={126} y={-46} hair="side" skin={2} up look={1} mouth="open" top="vest" pants={BLUE} tilt={-10} legs={STAND} arms={[[[-32, -112], [-20, -86]], [[34, -156], [12, -196]]]} />
      <Fig x={44} hair="long" hairC="#3a2018" skin={0} look={1} mouth="flat" top="kurta" shirt={GREEN} pants={WHITE} legs={STAND} arms={[[[-30, -110], [-12, -90]], [[30, -108], [10, -92]]]} />
      <path d="M196-292a13 13 0 1 1 18 12q-6 3-6 12M208-252h.1" stroke={RED} strokeWidth="6" />
    </>
  );
}

const TILE_C = [SUN, SKY, GREEN, WHITE, RED, SKY, SUN];
function Idea() {
  const icons = ["bill", "box", "chart", "rs", "person", "qr", "bank"];
  return (
    <>
      <circle cx="240" cy="-268" r="212" fill="#0a3a56" /><circle cx="240" cy="-268" r="156" fill={BLUE} />
      <Rays x={240} y={-268} r={164} n={13} from={160} to={380} len={26} />
      {icons.map((ic, i) => {
        const a = ((180 + (180 * i) / (icons.length - 1)) * Math.PI) / 180;
        return <Tile key={ic} icon={ic} i={i} s={1.12} c={TILE_C[i]} x={Math.round(240 + Math.cos(a) * 122)} y={Math.round(-262 + Math.sin(a) * 122)} r={[-8, 5, -4, 3, 6, -5, 8][i]} />;
      })}
      <g className="at-pulse" style={{ transformOrigin: "240px -272px" }}>
        <circle cx="240" cy="-272" r="60" fill={WHITE} stroke={INK} strokeWidth="2.6" />
        <Mark x={240} y={-272} s={0.112} />
      </g>
      <path d="M40 0H440" stroke={SKY} strokeWidth="3" />
      <Fig x={240} hair="curly" skin={2} up mouth="open" top="shirt" shirt={SUN} pants={SKY} legs={[[[-14, -44], [-20, -6]], [[14, -44], [20, -6]]]} toe={[-1, 1]} arms={[[[-46, -158], [-60, -200]], [[46, -158], [60, -200]]]} />
      <Plant x={390} s={0.9} /><Plant x={96} s={0.7} pot={RED} />
    </>
  );
}

function OneSale({ l }: { l: ArtLabels }) {
  return (
    <>
      <circle cx="322" cy="-168" r="154" fill={PALE} /><circle cx="322" cy="-168" r="100" fill="#c3dcec" />
      <path d="M0 0H480" stroke={INK} strokeWidth="2.6" />
      <path className="at-dash" d="M112-116C190-190 150-300 250-306C330-310 330-232 400-232" stroke={BLUE} strokeWidth="3.4" />
      <path className="at-dash" d="M112-116C190-150 220-168 296-160" stroke={BLUE} strokeWidth="3.4" />
      <path className="at-dash" d="M112-112C190-100 240-70 330-72" stroke={BLUE} strokeWidth="3.4" />
      <Fig x={56} hair="mop" skin={1} look={1} top="vest" shirt={SKY} pants={BLUE} legs={[[[-10, -44], [-16, -6]], [[14, -44], [18, -6]]]} arms={[[[-32, -110], [-20, -84]], [[38, -122], [54, -114]]]} />
      <g transform="translate(118 -128) scale(1.25)">
        <path d="M-13-21H13V21L6.500 16L0 21L-6.500 16L-13 21Z" fill={SUN} stroke={INK} strokeWidth="2.2" />
        <path d="M-7-12H7M-7-4H7M-7 4H2" stroke={INK} strokeWidth="2" />
      </g>
      <Label x={120} y={-80}>{l.sale}</Label>
      <Tile icon="box" x={420} y={-236} i={1} r={4} s={1.6} c={SUN} />
      <Label x={420} y={-184}>{l.stock}</Label>
      <Tile icon="book" x={324} y={-162} i={3} r={-4} s={1.6} c={BLUE} />
      <Label x={324} y={-112}>{l.accounts}</Label>
      <Tile icon="bank" x={364} y={-66} i={5} r={3} s={1.6} c={GREEN} />
      <Label x={364} y={-16}>{l.tax}</Label>
      <g transform="translate(400 -98)"><circle r="14" fill={WHITE} stroke={INK} strokeWidth="2.4" /><g transform="scale(.75)" stroke={GREEN} strokeWidth="4">{ICONS.check}</g></g>
      <Tile icon="qr" x={226} y={-298} i={2} r={-10} s={1} c={RED} />
      <Tile icon="rs" x={204} y={-94} i={4} r={8} s={0.95} c={SKY} />
    </>
  );
}

function Next() {
  return (
    <>
      <Room wall={BLUE} floor={NAVY}>
        <circle cx="318" cy="-150" r="112" fill={SUN} />
        <path d="M0 0V-92H46V-140H86V-74H168V-122H206V-60H262V-104H300V0ZM372 0V-118H414V-166H448V-84H480V0Z" fill="#0b3f5e" />
        <path d="M60-306h.1M150-292h.1M206-262h.1M440-296h.1M412-260h.1M20-250h.1" stroke={PALE} strokeWidth="4" />
      </Room>
      <path d="M30 0V-226H154V0Z" fill={SKY} stroke={INK} strokeWidth="3" />
      <rect x="22" y="-236" width="140" height="14" rx="4" fill={WHITE} stroke={INK} strokeWidth="2.6" />
      {[0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} className={r === 1 && c === 2 ? "at-blink" : undefined} x={47 + c * 34} y={-208 + r * 38} width="22" height="24" rx="3" fill={(r + c) % 3 === 1 ? NAVY : SUN} stroke={INK} strokeWidth="2.2" />))}
      <path d="M76 0V-30a16 16 0 0 1 32 0V0" fill={RED} stroke={INK} strokeWidth="2.6" />
      <path d="M92-238V-270M92-268H118L110-259L118-250H92" fill={RED} stroke={INK} strokeWidth="2.6" />
      <path d="M262-116V-154a40 40 0 0 1 80 0V-116" stroke={INK} strokeWidth="24" strokeLinecap="butt" />
      <path d="M262-116V-154a40 40 0 0 1 80 0V-116" stroke={PALE} strokeWidth="18" strokeLinecap="butt" />
      <rect x="230" y="-124" width="144" height="124" rx="18" fill={WHITE} stroke={INK} strokeWidth="3" />
      <rect x="246" y="-108" width="112" height="60" rx="10" fill={NAVY} />
      <circle className="at-pulse" style={{ transformOrigin: "302px -78px" }} cx="302" cy="-78" r="17" fill={GREEN} />
      <g transform="translate(302 -78)" stroke={WHITE} strokeWidth="3.4">{ICONS.check}</g>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={258 + i * 22} cy="-26" r="6" fill={i === 2 ? SUN : PALE} stroke={INK} strokeWidth="2" />)}
      <g className="at-rays" stroke={WHITE} strokeWidth="4"><path d="M322-222q-20-14-40 0" stroke={WHITE} style={delay(1)} /><path d="M336-240q-34-24-68 0" stroke={WHITE} style={delay(3)} /></g>
      <Fig x={196} hair="long" hairC="#3a2018" skin={0} look={1} top="shirt" shirt={RED} pants={NAVY} legs={[[[-14, -46], [-22, -6]], [[4, -44], [6, -6]]]} chest={[8, -138]} arms={[[[18, -118], [36, -112]], [[36, -108], [40, -84]]]} />
      <Fig x={426} hair="side" beard skin={2} look={-1} top="vest" shirt={WHITE} pants={SKY} toe={[-1, -1]} legs={[[[-10, -44], [-8, -6]], [[10, -44], [14, -6]]]} arms={[[[-38, -128], [-48, -118]], [[30, -108], [12, -88]]]} />
    </>
  );
}

function Team() {
  const flags = [RED, WHITE, BLUE, GREEN, WHITE, SKY, RED, BLUE, WHITE, GREEN];
  return (
    <>
      <Room wall={SUN} floor="#d99f00" h={400}>
        <path d="M40 0V-170a80 80 0 0 1 160 0V0Z" fill="#ffd25a" /><circle cx="392" cy="-170" r="96" fill="#ffd25a" />
      </Room>
      <path d="M0-352Q240-298 480-352" stroke={INK} strokeWidth="2.4" />
      {flags.map((c, i) => { const x = 28 + i * 47, y = -352 + 54 * (1 - ((x - 240) / 240) ** 2) * 0.5; return <path key={i} className="at-sway" d={`M${x - 12} ${y}H${x + 12}L${x} ${y + 24}Z`} fill={c} stroke={INK} strokeWidth="2" />; })}
      <Stool x={64} />
      <Fig x={64} hip={[0, -58]} chest={[4, -112]} hair="scarf" hairC={BLUE} skin={1} look={1} top="kurta" shirt={SKY} pants={WHITE} legs={[[[34, -58], [32, -6]], [[26, -54], [22, -6]]]} arms={[[[-26, -90], [-6, -70]], [[38, -132], [44, -172]]]} wave />
      <Desk x={102} w={80} />
      <Laptop x={136} y={-78} flip={-1} />
      <Fig x={244} hair="mop" skin={2} top="tee" shirt={RED} mouth="open" legs={STAND} toe={[-1, 1]} arms={[[[-38, -112], [-22, -90]], [[42, -156], [46, -198]]]} wave />
      <Stool x={418} />
      <Fig x={418} hip={[0, -58]} chest={[-4, -112]} hair="side" moustache skin={3} look={-1} top="vest" shirt={WHITE} pants={BLUE} toe={[-1, -1]} legs={[[[-34, -58], [-32, -6]], [[-26, -54], [-22, -6]]]} arms={[[[-34, -90], [-52, -84]], [[34, -134], [38, -174]]]} wave />
      <Desk x={300} w={80} />
      <Laptop x={344} y={-78} />
      <path d="M158-94V-77H174V-94ZM174-90q9 0 6 8h-6" fill={WHITE} stroke={INK} strokeWidth="2.2" />
    </>
  );
}

const VIEW = ["0 -330 480 366", "0 -330 480 366", "0 -330 480 366", "0 -330 480 366", "0 -480 480 484", "0 -340 480 344", "0 -330 480 366", "0 -400 480 436"];

/** Scene n (0-7) of the About story. Decorative: the text beside it tells the same thing. */
export default function AboutArt({ n, labels }: { n: number; labels: ArtLabels }) {
  const scenes = [Counter, Register, Triple, Imported, Idea, OneSale, Next, Team];
  const Scene = scenes[n] as (p: { l: ArtLabels }) => ReactNode;
  return (
    <svg className="at-art" viewBox={VIEW[n]} preserveAspectRatio={n > 5 ? "xMidYMax slice" : undefined} fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <Scene l={labels} />
    </svg>
  );
}
