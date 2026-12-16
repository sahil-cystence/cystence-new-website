import type { Dictionary } from "@/utils/getDictionary";
import { Glyph } from "../Finards-Lite/product/icons";
import CompanyReveal from "./CompanyReveal";
import ContactForm from "./ContactForm";
import { Arrow, OfficeBlock, d } from "./parts";
import "./company.css";

type Props = { dict: Dictionary; lang: string };

/* Contact page body: contact options (sales/demo, existing customers, careers), message form
   (posts to /api/contact), office with live map. Anchors: #options, #message, #office. */
export default function ContactSections({ dict, lang }: Props) {
  const c = dict.companyPages;
  const o = c.contact.options;
  const href = (h: string) => `/${lang}${h}`;

  return (
    <div className="co co-body cy-keep">
      <CompanyReveal />

      <section id="options" className="co-sec" aria-labelledby="co-options-title">
        <div className="co-sechead" data-rv="">
          <p className="co-eyebrow" dir="auto">
            {o.eyebrow}
          </p>
          <h2 id="co-options-title" className="co-h2" dir="auto">
            <span>{o.title1}</span> <span className="co-h2-mute">{o.title2}</span>
          </h2>
        </div>
        <ul className="co-opt-grid">
          <li className="co-opt co-opt-main" data-rv="" style={d(0)}>
            <span className="co-ic">
              <Glyph name="chart" size={22} color="currentColor" />
            </span>
            <h3 className="co-opt-title" dir="auto">
              {o.sales.title}
            </h3>
            <p className="co-opt-body" dir="auto">
              {o.sales.body}
            </p>
            <div className="co-opt-links">
              <a className="co-btn co-btn-yellow" href={href("/demo")}>
                {o.sales.cta}
                <Arrow />
              </a>
            </div>
          </li>
          <li className="co-opt" data-rv="" style={d(1)}>
            <span className="co-ic">
              <Glyph name="chat" size={22} color="currentColor" />
            </span>
            <h3 className="co-opt-title" dir="auto">
              {o.support.title}
            </h3>
            <p className="co-opt-body" dir="auto">
              {o.support.body}
            </p>
            {/* TODO(contact): when a support email or phone line exists, add it here as a mailto:/tel: link. */}
            <div className="co-opt-links">
              <a className="co-more" href={href("/finards-lite")}>
                {o.support.cta}
                <Arrow />
              </a>
              <a className="co-more" href="#office">
                {o.support.cta2}
                <Arrow />
              </a>
            </div>
          </li>
          <li className="co-opt" data-rv="" style={d(2)}>
            <span className="co-ic">
              <Glyph name="people" size={22} color="currentColor" />
            </span>
            <h3 className="co-opt-title" dir="auto">
              {o.careers.title}
            </h3>
            <p className="co-opt-body" dir="auto">
              {o.careers.body}
            </p>
            <div className="co-opt-links">
              <a className="co-more" href={href("/careers")}>
                {o.careers.cta}
                <Arrow />
              </a>
            </div>
          </li>
        </ul>
      </section>

      <ContactForm t={c.contact.form} />

      <OfficeBlock t={c.common.office} showCompany={false} />
    </div>
  );
}
