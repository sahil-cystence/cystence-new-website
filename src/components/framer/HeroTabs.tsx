"use client";
import ClientOnly from "./ClientOnly";
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";

// HeroTabs.js pulls in six animation bundles (~200 KB) that only render in the browser, so they load in
// their own chunk instead of delaying the page's hydration.
const Comp = dynamic(() => import("./vendor/HeroTabs.js").then((m) => { m.n(); return m.t; }), { ssr: false });

const MQ = "(max-width: 809.98px)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(MQ);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

type Labels = { tab1?: string; tab2?: string; tab3?: string; tab4?: string };

export default function HeroTabs({ labels = {} }: { labels?: Labels }) {
  const phone = useSyncExternalStore(subscribe, () => window.matchMedia(MQ).matches, () => false);
  return (
    <ClientOnly>
    <Comp
      autoSwitch={true}
      defaultTab={1}
      endHold={1}
      layout={phone ? "Mobile" : "Auto"}
      mode={phone ? "Dropdown" : "Tabs"}
      showProgress={true}
      showTab4={true}
      stageHeight={640}
      style={{ height: "100%", maxWidth: "100%", width: "100%" }}
      tab1Animation="ERP setup"
      tab1Label={labels.tab1 ?? "ERP setup"}
      tab2Animation="Inventory"
      tab2Label={labels.tab2 ?? "FBR sync"}
      tab3Animation="Agent ready"
      tab3Label={labels.tab3 ?? "AI-ready"}
      tab4Animation="Analytics"
      tab4Label={labels.tab4 ?? "Analytics"}
    />
    </ClientOnly>
  );
}
