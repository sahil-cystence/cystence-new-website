"use client";
import ClientOnly from "./ClientOnly";
import { n as init, t as Comp } from "./vendor/HeroDriftCaught.js";

init();

export default function HeroDriftCaught(props: Record<string, unknown>) {
  return <ClientOnly><Comp {...props} /></ClientOnly>;
}
