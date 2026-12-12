import type { Dictionary } from "@/utils/getDictionary";
import Meet from "./sym/Meet";
import Every from "./sym/Every";
import Tasks from "./sym/Tasks";
import Work from "./sym/Work";
import Tools from "./sym/Tools";
import RolesSection from "./sym/RolesSection";
import Branches from "./sym/Branches";
import Security from "./sym/Security";
import Reveal from "./Reveal";

/* Finards Lite product story below the hero. One file per section in ./sym. */
export default function ProductSections({ dict }: { dict: Dictionary }) {
  const p = dict.finardsLite.product;
  return (
    <div className="fp cy-keep">
      <Meet t={p.meet} />
      <Every t={p.every} />
      <Tasks t={p.tasks} />
      <Work t={p.work} />
      <Tools t={p.tools} />
      <RolesSection t={p.roles} />
      <Branches t={p.branches} />
      <Security t={p.security} />
      <Reveal />
    </div>
  );
}
