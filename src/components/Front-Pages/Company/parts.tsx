import type { CSSProperties, ReactNode } from "react";
import type { Dictionary } from "@/utils/getDictionary";

export type CP = Dictionary["companyPages"];

/* Stagger delay for [data-rv] blocks. */
export const d = (n: number) => ({ "--d": `${n * 0.08}s` }) as CSSProperties;

/* Hyderabad office pin: Dawood Super Market, Auto Bahn Rd (the Google Maps place link Cystence supplied). */
const OFFICE_PIN = "25.3762402,68.338794";
export const MAPS_URL = "https://maps.app.goo.gl/GGA6vVWz19vCFkLN6";

export const SOCIAL = [
  { key: "linkedin", href: "https://www.linkedin.com/company/cystence/" },
  { key: "facebook", href: "https://www.facebook.com/share/1L6DjtgqXj/?mibextid=wwXIfr" },
  { key: "instagram", href: "https://www.instagram.com/cystence_?fqnt=Z2hvaHRtazdvdHox" },
  { key: "x", href: "https://x.com/Cystence" },
] as const;

export function Arrow() {
  return (
    <svg className="co-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 7h10M8 3l4 4-4 4" />
    </svg>
  );
}

/* The four Cystence brand shapes (arch, leaf, rounded square, circle) as a 2x2 mosaic. */
export function Shapes({ className = "" }: { className?: string }) {
  return (
    <span className={`co-shapes ${className}`} aria-hidden="true">
      <i className="co-sh co-sh-arch" />
      <i className="co-sh co-sh-leaf" />
      <i className="co-sh co-sh-sq" />
      <i className="co-sh co-sh-dot" />
    </span>
  );
}

export function Status({ kind, children }: { kind: string; children: ReactNode }) {
  return (
    <span className={`co-status co-status-${kind}`}>
      <i />
      {children}
    </span>
  );
}

const SOCIAL_PATHS: Record<string, ReactNode> = {
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 10v7M8 7v.01M12 17v-7M12 13a3 3 0 0 1 6 0v4" />
    </>
  ),
  facebook: <path d="M14 21v-8h3l.5-3H14V8.5c0-.9.4-1.5 1.6-1.5H17.6V4.3A20 20 0 0 0 15 4c-2.6 0-4 1.5-4 4.2V10H8v3h3v8" />,
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5v.01" />
    </>
  ),
  x: <path d="M4 4l16 16M20 4L4 20" />,
};

export function SocialIcon({ name }: { name: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {SOCIAL_PATHS[name]}
    </svg>
  );
}

/* Row of social links (same accounts as the footer). */
export function SocialLinks({ t }: { t: CP["common"]["social"] }) {
  return (
    <ul className="co-social">
      {SOCIAL.map((s, i) => (
        <li key={s.key} data-rv="" style={d(i)}>
          <a className="co-social-link" href={s.href} target="_blank" rel="noopener noreferrer">
            <span className="co-social-ic">
              <SocialIcon name={s.key} />
            </span>
            <span>{t[s.key]}</span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* Google Map of the office (keyless embed), lazy-loaded. */
export const MAP_EMBED = `https://www.google.com/maps?q=${OFFICE_PIN}&z=17&output=embed`;
export function OfficeMap({ t }: { t: CP["common"]["office"] }) {
  return (
    <div className="co-map co-map-live">
      <iframe
        className="co-map-frame"
        src={MAP_EMBED}
        title={`${t.mapPin}, ${t.mapCity}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

/* Navy office band: address, Google Maps link and the live map. Anchor: #office. */
export function OfficeBlock({ t, showCompany = true }: { t: CP["common"]["office"]; showCompany?: boolean }) {
  return (
    <section id="office" className="co-sec co-office" aria-labelledby="co-office-title" data-rv="">
      <div className="co-office-copy">
        <p className="co-eyebrow co-eyebrow-inv" dir="auto">
          {t.eyebrow}
        </p>
        <h2 id="co-office-title" className="co-h2 co-h2-inv" dir="auto">
          <span>{t.title1}</span> <span className="co-h2-mute">{t.title2}</span>
        </h2>
        <address className="co-addr">
          <span className="co-addr-label" dir="auto">
            {t.label}
          </span>
          {showCompany ? <b dir="auto">{t.company}</b> : null}
          <span dir="auto">{t.address}</span>
          {/* TODO(contact): add the office phone number and a contact email here once Cystence publishes them. */}
        </address>
        <a className="co-btn co-btn-yellow" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
          {t.maps}
          <Arrow />
        </a>
      </div>
      <OfficeMap t={t} />
    </section>
  );
}

/* Closing card with brand mosaic, title, body and two CTAs. */
export function Closing({ title, body, primary, secondary }: { title: string; body: string; primary: { label: string; href: string }; secondary: { label: string; href: string } }) {
  return (
    <section className="co-sec co-close" data-rv="">
      <Shapes />
      <h2 className="co-close-title" dir="auto">
        {title}
      </h2>
      <p className="co-lead" dir="auto">
        {body}
      </p>
      <div className="co-ctas">
        <a className="co-btn co-btn-dark" href={primary.href}>
          {primary.label}
          <Arrow />
        </a>
        <a className="co-btn co-btn-light" href={secondary.href}>
          {secondary.label}
        </a>
      </div>
    </section>
  );
}
