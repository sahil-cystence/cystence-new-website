"use client";
import dynamic from "next/dynamic";
import ClientOnly from "./ClientOnly";
// System.js exports: a = logo fade row, r = branch numbers panel, s = security churro panel, t = system diagram.
// c, o, i, n are module initialisers.
// The bundle is ~450 KB and only renders in the browser, so it loads in its own chunk instead of
// delaying the page's hydration (the nav and phone menu stay dead until hydration finishes).
let sys: Promise<typeof import("./vendor/System.js")> | undefined;
const load = () => (sys ??= import("./vendor/System.js").then((m) => { m.c(); m.o(); m.i(); m.n(); return m; }));
const LogoFade = dynamic(() => load().then((m) => m.a), { ssr: false });
const R = dynamic(() => load().then((m) => m.r), { ssr: false });
const S = dynamic(() => load().then((m) => m.s), { ssr: false });
const T = dynamic(() => load().then((m) => m.t), { ssr: false });

type P = Record<string, unknown>;
export const SystemA = (p: P) => <ClientOnly><LogoFade fadeSeconds={0.8} holdSeconds={8} rise={16} slots="auto" style={{ maxWidth: "100%", width: "100%" }} {...p} /></ClientOnly>;
export const SystemR = (p: P) => <ClientOnly><R {...p} /></ClientOnly>;
export const SystemS = (p: P) => <ClientOnly><S {...p} /></ClientOnly>;
export const SystemT = (p: P) => <ClientOnly><T {...p} /></ClientOnly>;
