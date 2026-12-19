/* eslint-disable */
// @ts-nocheck
/* Generated from the Framer page; markup kept 1:1 for pixel parity. Strings live in the dictionaries. */
import NavAccordion from "./NavAccordion";
import LanguageSelector from "@/components/common/LanguageSelector";
type Props = { dict: any; lang: string };

export default function PhoneMenu({ dict, lang }: Props) {
  const t = dict.layout.mobileMenu;
  return (<div className="framer-1yaglq4" data-framer-name="Menu" style={{backgroundColor:"rgb(255, 255, 255)",borderRadius:"16px",boxShadow:"rgba(0, 0, 0, 0.15) 0px 0px 15px 0px",transform:"none",transformOrigin:"50% 50% 0px"}}><div className="framer-i8aqqg-container" style={{transform:"none",transformOrigin:"50% 50% 0px"}}><NavAccordion dict={dict} lang={lang} size="Phone" /></div><div className="framer-8ngwoq-container cy-menu-lang" style={{transform:"none",transformOrigin:"50% 50% 0px"}}><LanguageSelector label={dict.layout.shell.language} className="cy-lang-nav cy-lang-full" /></div></div>);
}
