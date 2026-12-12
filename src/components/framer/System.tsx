"use client";
import ClientOnly from "./ClientOnly";
// System.js exports: a = logo fade row, r = branch numbers panel, s = security churro panel, t = system diagram.
// c, o, i, n are module initialisers.
import { a as LogoFade, r as R, s as S, t as T, c as i1, o as i2, i as i3, n as i4 } from "./vendor/System.js";

i1(); i2(); i3(); i4();

type P = Record<string, unknown>;
export const SystemA = (p: P) => <ClientOnly><LogoFade fadeSeconds={0.8} holdSeconds={8} rise={16} slots="auto" style={{ maxWidth: "100%", width: "100%" }} {...p} /></ClientOnly>;
export const SystemR = (p: P) => <ClientOnly><R {...p} /></ClientOnly>;
export const SystemS = (p: P) => <ClientOnly><S {...p} /></ClientOnly>;
export const SystemT = (p: P) => <ClientOnly><T {...p} /></ClientOnly>;
