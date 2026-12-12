import { notFound } from "next/navigation";

// Any unknown path under a locale renders the not-found UI.
export default function CatchAll() {
  notFound();
}
