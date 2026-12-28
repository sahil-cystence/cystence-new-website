import "./cta-art.css";

/* Looping artwork for the two cards in the shared CTA (CtaSection.tsx), decorative, CSS only (cta-art.css). The two are
   different on purpose: IoT is a dark close-up of the devices, NOVA a light 3D model of a company.
   No ids in the SVGs: the CTA is rendered once per breakpoint, so each drawing is on the page four times. */
const Art = ({ name, children }: { name: string; children: React.ReactNode }) => (
  <div className={`ca ca-${name} cy-keep`} aria-hidden="true">
    <svg viewBox="0 0 320 95.4" fill="none" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
  </div>
);
const CARD = "M-4-2.500h6a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1M4.500-3.500a3 3 0 0 1 1.500 2.500";
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
const CODE = [1, 4, 8, 6]; // index in KEYS, in the order they are pressed

/* Face mesh, around 0,0 */
const NODES = [[0, -25], [13, -20], [18, -5], [15, 10], [7, 22], [-7, 22], [-15, 10], [-18, -5], [-13, -20], [0, -11], [-8, -5], [8, -5], [0, 4], [-6, 12], [6, 12]];
const LINKS = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 0], [8, 9, 1], [0, 9, 12], [7, 10, 9, 11, 2], [10, 12, 11], [6, 13, 12, 14, 3], [10, 13, 5], [11, 14, 4], [13, 14]];
const mesh = (l: number[]) => "M" + l.map((i) => NODES[i].join(" ")).join("L");

/* Cystence IoT: two projects, one scene each. First the face terminal (after the Dahua DHI-ASI3213A-W) maps a face and
   approves it; then the keypad lock (after the DHI-ASI1201E) takes a code, draws its bolt and the door opens. One gold
   disc carries each scene into the next. Neither device shows the maker's logo. */
export function IotArt() {
  return (
    <Art name="iot">
      <g className="ca-scene ca-a">
        <g className="ca-push">
          <path className="ca-beam" d="M112 44L204 10V86z" />
          <g className="ca-enter">
            <g transform="translate(12 0)">
        <rect className="ca-dev" x="22" y="9" width="79" height="77" rx="5" />
        <circle className="ca-lens" cx="52" cy="16.500" r="1.900" /><circle className="ca-lens" cx="71" cy="16.500" r="1.900" />
        <rect x="28" y="23" width="67" height="41" rx="1.500" fill="#d5e8f2" />
        <path d="M44 64c0-8 7-12 17.500-12S79 56 79 64z" fill="#1279b0" />
        <path d="M57 48h9v6a4.500 4.500 0 0 1-9 0z" fill="#d99a72" />
        <ellipse cx="61.500" cy="41" rx="8.500" ry="10" fill="#eeb48c" />
        <path d="M52.500 40c-1.500-9 3-13 9-13s10.500 4 9 13c-1-4-2.500-6-4-6.500-3 1.500-8 1.500-10.500 0-2 .5-3 3-3.500 6.500z" fill="#3a2a22" />
        <path d="M58 40.500v.6M65 40.500v.6M58.500 45.500c1.800 1.600 4.200 1.600 6 0" stroke="#3a2a22" strokeWidth="1.300" />
        <path className="ca-frame" d="M47 32v-5h5M71 27h5v5M76 54v5h-5M52 59h-5v-5" />
        <path className="ca-scan" d="M46 28h31" />
        <path className="ca-card" d={CARD} transform="translate(61.500 74.500)" />
        <path className="ca-sheen" d="M23 14a4 4 0 0 1 4-4h40L38 85H27a4 4 0 0 1-4-4z" />
            </g>
          </g>
          <g transform="translate(222 47.700)">
            <circle className="ca-track" r="35" />
            <circle className="ca-ring" r="35" pathLength={1} transform="rotate(-90)" />
            {LINKS.map((l, i) => <path key={i} className="ca-mesh" style={{ animationDelay: `${i * 0.09}s` }} d={mesh(l)} pathLength={1} />)}
            {NODES.map(([x, y], i) => <circle key={i} className="ca-node" style={{ animationDelay: `${i * 0.05}s` }} cx={x} cy={y} r="1.900" />)}
          </g>
        </g>
      </g>

      <g className="ca-scene ca-b">
        <rect className="ca-night" width="320" height="95.400" />
        <g className="ca-push ca-push-b">
          <rect x="146" y="-6" width="180" height="108" fill="#ffd45c" />
          <path className="ca-rays" d="M150 48L240-10M150 48L262 20M150 48h120M150 48L262 78M150 48L240 106" />
          <g className="ca-leaf">
            <rect x="150" y="-6" width="176" height="108" fill="#0f4a6b" />
            <path d="M212-6v40h92V-6M212 102V66h92v36" stroke="#2f7ba6" strokeWidth="1.500" />
            <g className="ca-bolt"><rect x="135" y="26" width="34" height="11" rx="2" fill="#dfe9ef" /><path d="M137 28.500h24" stroke="#fff" strokeWidth="1.500" /></g>
            <rect x="157" y="14" width="30" height="67" rx="6" fill="#0a0e12" stroke="#5b7382" strokeWidth="1.200" />
            {[0, 1, 2, 3].map((i) => <circle key={i} className="ca-digit" style={{ animationDelay: `${i * 0.4}s` }} cx={163.6 + i * 5.6} cy="24" r="1.700" />)}
            <g className="ca-lever"><rect x="168" y="48" width="48" height="8" rx="4" fill="#cfd9df" /><path d="M175 50.500h36" stroke="#fff" strokeWidth="1.300" /></g>
            <circle cx="172" cy="52" r="7.500" fill="#e9f0f4" stroke="#8fa3af" strokeWidth="1" /><path d="M172 49.800v4.400" stroke="#0a0e12" strokeWidth="1.600" />
          </g>
          <path d="M126-6h20v108h-20z" fill="#cfe7f3" /><path d="M141 23h5v17h-5z" fill="#7f97a5" />
          <g transform="translate(-229.700 -5) scale(1.110)">
            <rect className="ca-dev" x="240" y="7" width="36" height="81" rx="4.500" />
            <path d="M241 65h34v18.500a3.500 3.500 0 0 1-3.500 3.500h-27a3.500 3.500 0 0 1-3.500-3.500z" fill="#1c2329" />
            {KEYS.map((k, i) => {
              const x = 249 + (i % 3) * 9, y = 17.5 + Math.floor(i / 3) * 10.5, at = CODE.indexOf(i);
              return (
                <g key={k}>
                  {at >= 0 && <circle className="ca-press" style={{ animationDelay: `${at * 0.4}s` }} cx={x} cy={y} r="5" />}
                  <text className="ca-num" x={x} y={y + 2.6}>{k}</text>
                </g>
              );
            })}
            <path className="ca-led" d="M255.500 59.500h5" />
            <path className="ca-card" d={CARD} transform="translate(258 76)" />
            <path className="ca-sheen" d="M241 12a4 4 0 0 1 4-4h16l-14 57h-6z" />
          </g>
          <path className="ca-wire" d="M80 60h40" /><path className="ca-pulse" d="M80 60h40" pathLength={1} />
        </g>
      </g>

      <circle className="ca-disc" r="1" />
      <g transform="translate(225 47.700)">
        <path className="ca-burst" d="M0-41v-5M29-29l3.500-3.500M41 0h5M29 29l3.500 3.500M0 41v5M-29 29l-3.500 3.500M-41 0h-5M-29-29l-3.500-3.500" />
        <path className="ca-yes" d="M-15 1l10 10L15-10" pathLength={1} />
      </g>
    </Art>
  );
}

/* An isometric block standing on x,y (centre of its base). w: half its width, h: height, c: [top, left, right] */
type Tone = [string, string, string];
const WHITE: Tone = ["#ffffff", "#dcebf3", "#c3dbe8"], BLUE: Tone = ["#6aa9cf", "#1279b0", "#0c5f8c"], GOLD: Tone = ["#ffd65a", "#f5b800", "#d99f00"], NAVY: Tone = ["#1b5a7d", "#003a59", "#002233"];
const Block = ({ x = 0, y = 0, w, h, c }: { x?: number; y?: number; w: number; h: number; c: Tone }) => (
  <g>
    <path fill={c[1]} d={`M${x - w} ${y - h}L${x} ${y - h + w / 2}V${y + w / 2}L${x - w} ${y}z`} />
    <path fill={c[2]} d={`M${x + w} ${y - h}L${x} ${y - h + w / 2}V${y + w / 2}L${x + w} ${y}z`} />
    <path fill={c[0]} d={`M${x} ${y - h - w / 2}L${x + w} ${y - h}L${x} ${y - h + w / 2}L${x - w} ${y - h}z`} />
  </g>
);
const Person = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g><path d={`M${x - 4} ${y}v-6a4 4 0 0 1 8 0v6a4 2 0 0 1-8 0z`} fill={c} /><circle cx={x} cy={y - 13} r="3.400" fill="#eeb48c" /></g>
);
/* finance, people, warehouse, production */
const DEPTS = [
  <g key="f">{[[-10, -5, 11, BLUE], [0, 0, 19, BLUE], [10, 5, 28, GOLD]].map(([x, y, h, c], i) => <g key={i} className="ca-grow" style={{ transformOrigin: `${x}px ${y}px` }}><Block x={x as number} y={y as number} w={5.5} h={h as number} c={c as Tone} /></g>)}</g>,
  <g key="p">{[[0, -4, "#6aa9cf"], [-10, 2, "#1279b0"], [9, 3, "#f5b800"]].map(([x, y, c], i) => <g key={i} className={`ca-hop ca-n${i}`}><Person x={x as number} y={y as number} c={c as string} /></g>)}</g>,
  <g key="w">{[[-8, 0, 0, GOLD], [8, 0, 1, BLUE], [0, -9, 2, GOLD]].map(([x, y, n, c]) => <g key={n as number} className={`ca-fall ca-n${n}`}><Block x={x as number} y={y as number} w={8} h={9} c={c as Tone} /></g>)}</g>,
  <g key="m"><g className="ca-belt"><Block w={5} h={7} c={BLUE} /></g><Block x={0} y={-1} w={9.5} h={17} c={NAVY} /><path d="M-6-9.500l4 2" stroke="#f5b800" strokeWidth="2" /><g className="ca-made"><Block w={5} h={7} c={GOLD} /></g></g>,
];

/* NOVA Enterprise: each department works in turn and sends its data to the middle, where it adds one floor to the
   company tower. The gold roof lands last and the whole company lights up. */
export function NovaArt() {
  return (
    <Art name="nova">
      <g className="ca-cam">
        <ellipse className="ca-wave" cx="160" cy="72" rx="34" ry="17" /><ellipse className="ca-wave ca-wave-2" cx="160" cy="72" rx="34" ry="17" />
        <path className="ca-road" d="M38 72H282" />
        {[38, 98, 222, 282].map((x, i) => (
          <g key={x} className={`ca-d${i}`}>
            <path className="ca-data" d={`M${x} 72H160`} pathLength={1} />
            <g transform={`translate(${x} 74) scale(1.13)`}>
              <g className="ca-slab"><Block w={25} h={4} c={WHITE} /><path className="ca-rim" d="M0-16.500L25-4L0 8.500L-25-4z" /><g transform="translate(0 -4)">{DEPTS[i]}</g></g>
            </g>
          </g>
        ))}
        <g transform="translate(160 75)">
          <Block w={29} h={5} c={NAVY} />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} className={`ca-floor ca-f${i}`}>
              <Block y={-5 - i * 11} w={20} h={10} c={WHITE} />
              <path d={`M-17 ${-7.6 - i * 11}l14 7M17 ${-7.6 - i * 11}l-14 7`} stroke="#1279b0" strokeWidth="3.400" strokeLinecap="butt" strokeDasharray="3.200 1.300" />
            </g>
          ))}
          <g className="ca-floor ca-f4"><Block y={-49} w={21} h={3.5} c={GOLD} /></g>
        </g>
      </g>
    </Art>
  );
}
