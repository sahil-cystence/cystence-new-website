"use client";
import { useEffect } from "react";

/* "Copy prompt" buttons in the AI prompts block: copy the setup prompt, as Framer's CopyPromptButton did. */
export default function CopyPrompt({ text }: { text: string }) {
  useEffect(() => {
    const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-framer-name="Copy prompt button"] button'));
    const onClick = () => { navigator.clipboard?.writeText(text).catch(() => {}); };
    buttons.forEach((b) => b.addEventListener("click", onClick));
    return () => buttons.forEach((b) => b.removeEventListener("click", onClick));
  }, [text]);
  return null;
}
