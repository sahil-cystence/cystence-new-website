/* eslint-disable */
// @ts-nocheck
/* Homepage hero (generated from the hero markup); markup kept 1:1 for pixel parity. Strings live in the dictionaries. */
"use client";
import { useEffect, useRef } from "react";
import { uiLabels } from "@/config/uiLabels";
import { initHero } from "./hero/heroMotion";
import HeroSets from "./hero/HeroSets";

type Props = { dict: any; lang: string };

export default function HeroSection({ dict, lang }: Props) {
  const t = dict.home.hero;
  const ref = useRef<HTMLElement>(null);
  useEffect(() => initHero(ref.current, t, uiLabels(lang)), [t, lang]);
  return (<section ref={ref} id="cy-h0" className="cy-keep h0-pre" aria-label={t.cystenceSellMoreFileLess}><div className="h0-stage"><canvas className="h0-track" aria-hidden="true"></canvas><div className="h0-sweep" aria-hidden="true"></div><h1 className="h0-title"><span className="h0-ln"><span>{t.sellMore}</span></span><span className="h0-ln"><span>{t.fileLess}</span></span></h1><div className="h0-side"><p className="h0-in" style={{"--d":".55s"}}>{t.aiPoweredErpThatCloses}</p><div className="h0-btns h0-in" style={{"--d":".7s"}}><a className="h0-btn h0-btn--solid" href={`/${lang}/demo`}>{t.startFreeTrial}</a><a className="h0-btn h0-btn--ghost" href={`/${lang}/demo`}>{t.getADemo}</a></div></div><div className="h0-nodes" role="tablist" aria-label={t.howCystenceWorks}><button className="h0-node" role="tab" data-i="0" style={{left:"285px","--d":"1.0s"}} aria-label={t.record}><span className="h0-label">{t.record}</span><span className="h0-box"><svg viewBox="0 0 24 24"><path d="M7 3h7l4 4v14H7z M14 3v4h4 M9.5 11h6 M9.5 14h6 M9.5 17h4" /></svg></span></button><button className="h0-node" role="tab" data-i="1" style={{left:"518px","--d":"1.08s"}} aria-label={t.sync}><span className="h0-label">{t.sync}</span><span className="h0-box"><svg viewBox="0 0 24 24"><path d="M19 8a7.5 7.5 0 0 0-13.2-2.3L4 7.5 M4 3.5v4h4 M5 16a7.5 7.5 0 0 0 13.2 2.3L20 16.5 M20 20.5v-4h-4" /></svg></span></button><button className="h0-node" role="tab" data-i="2" style={{left:"751px","--d":"1.16s"}} aria-label={t.analyze}><span className="h0-label">{t.analyze}</span><span className="h0-box"><svg viewBox="0 0 24 24"><path d="M4 20h16 M7 16v-4 M11 16V8 M15 16v-6 M19 16V5" /></svg></span></button><button className="h0-node" role="tab" data-i="3" style={{left:"985px","--d":"1.24s"}} aria-label={t.grow}><span className="h0-label">{t.grow}</span><span className="h0-box"><svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg></span></button></div><div className="h0-drop" aria-hidden="true"></div><HeroSets t={t} ui={uiLabels(lang)} /></div></section>);
}
