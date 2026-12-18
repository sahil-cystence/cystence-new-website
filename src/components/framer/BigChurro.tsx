"use client";
import ClientOnly from "./ClientOnly";
import { n as init, t as Comp } from "./vendor/Big_churro.js";

init();

/* `still` (local patch in vendor/Big_churro.js) renders the finished tubes with no per-stroke
   animation. The draw-in animated ~60 stroke-dashoffsets on a 2000px+ masked SVG at once, which
   repainted the whole SVG every frame and made the Finards Lite hero lag. The reveal is now a
   mask wipe on the wrapper (site.css, .cy-churro-reveal), so the SVG is painted once. */
export default function BigChurro() {
  return <ClientOnly><div className="cy-churro-reveal"><Comp edgeFade={12} fullShape={true} replayOnView={false} startDelay={0} texture={true} tipStyle="fade" still={true} style={{ width: "100%" }} /></div></ClientOnly>;
}
