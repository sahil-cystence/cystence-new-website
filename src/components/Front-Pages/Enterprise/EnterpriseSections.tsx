import type { Dictionary } from "@/utils/getDictionary";
import Compare from "./Compare";
import ConnectArt from "./Connect";
import Icon, { NovaMark, type IconName } from "./Icons";
import Mosaic from "./Mosaic";
import NvReveal from "./NvReveal";
import PlatformTabs from "./PlatformTabs";
import Processes from "./Processes";
import "./enterprise.css";

/* Lucide icons, in the order of t.hub.left (controls) and t.hub.right (modules) */
const HUB_LEFT: IconName[] = ["lu-shield-user", "lu-workflow", "lu-history", "lu-building-2"];
const HUB_RIGHT: IconName[] = ["lu-wallet", "lu-handshake", "lu-shopping-cart", "lu-package", "lu-factory", "lu-badge-check", "lu-wrench", "lu-users"];

/* Body of /[lang]/enterprise: platform tabs, before/after, platform hub, integrations, processes,
   closing CTA and a small cross-link block. */
export default function EnterpriseSections({ dict, lang }: { dict: Dictionary; lang: string }) {
  const t = dict.enterprisePage;
  const allModules = t.platform.tabs.flatMap((x) => x.modules.map((m) => m.name));
  const ledgerMods = [allModules[0], allModules[4], allModules[5], allModules[6], allModules[8], allModules[9], allModules[10], allModules[11]];
  return (
    <main className="nv nv-main cy-keep">
      <NvReveal />
      <section className="nv-sec nv-sec-plat" aria-label={t.platform.tabs.map((x) => x.name).join(", ")}>
        <PlatformTabs t={t.platform} lang={lang} />
      </section>

      <section className="nv-sec nv-sec-cmp" aria-label={`${t.compare.before} / ${t.compare.after}`}>
        <Compare t={t.compare} modules={ledgerMods} />
      </section>

      <section className="nv-sec nv-sec-hub">
        <div className="nv-frame nv-hub">
          <div className="nv-hub-copy" data-nv-rv="">
            <p className="nv-eyebrow">
              <span aria-hidden="true">‹</span>
              <span dir="auto">{t.hub.eyebrow}</span>
              <span aria-hidden="true">›</span>
            </p>
            <h2 className="nv-h2" dir="auto">
              {t.hub.title}
            </h2>
            <p className="nv-body" dir="auto">
              {t.hub.body}
            </p>
            <a className="nv-btn" href={`/${lang}/demo`}>
              {t.hub.cta}
            </a>
          </div>
          <div className="nv-hub-art" data-nv-rv="">
            <ul className="nv-hub-col">
              {HUB_LEFT.map((ic, i) => (
                <li key={ic} className="nv-hub-tile" data-label={t.hub.left[i]}>
                  <Icon name={ic} size={26} />
                  <span className="nv-sr">{t.hub.left[i]}</span>
                </li>
              ))}
            </ul>
            <div className="nv-hub-line" aria-hidden="true">
              <i />
            </div>
            <span className="nv-hub-glyph" aria-hidden="true">
              <Icon name="lu-link" size={30} />
            </span>
            <div className="nv-hub-line" aria-hidden="true">
              <i />
            </div>
            <span className="nv-hub-core">
              <NovaMark size={44} />
              <span className="nv-sr">{t.hub.center}</span>
            </span>
            <div className="nv-hub-line" aria-hidden="true">
              <i />
            </div>
            <ul className="nv-hub-grid">
              {HUB_RIGHT.map((ic, i) => (
                <li key={ic} className="nv-hub-tile" data-label={t.hub.right[i]}>
                  <Icon name={ic} size={26} />
                  <span className="nv-sr">{t.hub.right[i]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="nv-sec nv-sec-conn">
        <div className="nv-frame nv-conn">
          <div className="nv-conn-copy" data-nv-rv="">
            <p className="nv-eyebrow nv-eyebrow-sun">
              <span aria-hidden="true">‹</span>
              <span dir="auto">{t.connect.eyebrow}</span>
              <span aria-hidden="true">›</span>
            </p>
            <div>
              <h2 className="nv-h2" dir="auto">
                {t.connect.title}
              </h2>
              <p className="nv-body" dir="auto">
                {t.connect.body}
              </p>
              <a className="nv-btn" href={`/${lang}/products`}>
                {t.connect.cta}
              </a>
            </div>
          </div>
          <ConnectArt labels={t.connect.tiles} />
        </div>
      </section>

      <section className="nv-sec nv-sec-proc">
        <div className="nv-proc-head" data-nv-rv="">
          <p className="nv-eyebrow nv-eyebrow-sky">
            <span aria-hidden="true">‹</span>
            <span dir="auto">{t.processes.eyebrow}</span>
            <span aria-hidden="true">›</span>
          </p>
          <h2 className="nv-h2 nv-proc-title" dir="auto">
            {t.processes.title}
          </h2>
        </div>
        <Processes t={t.processes} lang={lang} />
      </section>

      <section className="nv-sec nv-sec-final">
        <div className="nv-frame nv-final">
          <div className="nv-final-copy" data-nv-rv="">
            <h2 className="nv-final-title" dir="auto">
              {t.final.title}
            </h2>
            <div className="nv-btns">
              <a className="nv-btn nv-btn-dark" href={`/${lang}/demo`}>
                {t.final.primary}
              </a>
              <a className="nv-btn" href={`/${lang}/products`}>
                {t.final.secondary}
              </a>
            </div>
          </div>
          <Mosaic
            className="nv-final-tiles"
            cells={[
              ["hex", 2, 0],
              ["chev", 0, 1],
              ["dia", 1, 1, 2],
              ["arch", 0, 2],
            ]}
          />
        </div>
        <div className="nv-frame nv-ask" data-nv-rv="">
          <h2 className="nv-h2" dir="auto">
            {t.ask.title}
          </h2>
          <p className="nv-body" dir="auto">
            {t.ask.body}
          </p>
          <a className="nv-btn nv-btn-lg" href={`/${lang}/products`}>
            <NovaMark size={18} />
            {t.ask.cta}
            <Icon name="arrow" size={14} />
          </a>
        </div>
      </section>
    </main>
  );
}
