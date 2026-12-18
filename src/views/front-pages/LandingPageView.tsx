import type { Dictionary } from "@/utils/getDictionary";
import { i18n, type Locale } from "@/config/i18n";
import FramerShell from "@/components/Front-Pages/FramerShell";
import HeroSection from "@/components/Front-Pages/Home/HeroSection";
import AiPrompts from "@/components/Front-Pages/Home/AiPrompts";
import InvoiceSyncBlock from "@/components/Front-Pages/Home/InvoiceSyncBlock";
import BranchNumbersBlock from "@/components/Front-Pages/Home/BranchNumbersBlock";
import SystemSection from "@/components/Front-Pages/Home/SystemSection";
import QuoteSection from "@/components/Front-Pages/Home/QuoteSection";
import EnterpriseSection from "@/components/Front-Pages/Home/EnterpriseSection";
import TestimonialSection from "@/components/Front-Pages/Home/TestimonialSection";
import CustomerStories from "@/components/Front-Pages/Home/CustomerStories";
import CarouselController from "@/components/Front-Pages/Home/CarouselController";
import CopyPrompt from "@/components/Front-Pages/Home/CopyPrompt";

type Props = { dictionary: Dictionary; lang: string };

export default function LandingPageView({ dictionary, lang }: Props) {
  const p = { dict: dictionary, lang };
  return (
    <>
      <div dir={i18n.langDirection[lang as Locale] ?? "ltr"}>
        <HeroSection {...p} />
      </div>
      <FramerShell {...p}>
        <div className="framer-1qnlgjv" data-framer-name="Sections">
          <AiPrompts {...p} />
          <InvoiceSyncBlock {...p} />
          <BranchNumbersBlock {...p} />
          <SystemSection {...p} />
          <QuoteSection {...p} />
          <EnterpriseSection {...p} />
          <TestimonialSection {...p} />
          <CustomerStories {...p} />
        </div>
        <CarouselController />
        <CopyPrompt text={dictionary.home.aiPrompts.copyPromptText} />
      </FramerShell>
    </>
  );
}
