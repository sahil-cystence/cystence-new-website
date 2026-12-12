"use client";
import ClientOnly from "./ClientOnly";
import { n as init, t as Comp } from "./vendor/Big_churro.js";

init();

export default function BigChurro() {
  return <ClientOnly><Comp edgeFade={12} fullShape={true} replayOnView={false} startDelay={0} texture={true} tipStyle="fade" style={{ width: "100%" }} /></ClientOnly>;
}
