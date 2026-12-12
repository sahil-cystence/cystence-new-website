"use client";
import { useEffect } from "react";
import { initDarkMode } from "./darkmode";

/** Mounts the dark-mode toggle (placed next to "Login" in the nav) and the colour remapper. */
export default function ThemeToggle() {
  useEffect(() => initDarkMode(), []);
  return null;
}

/** Runs before paint so a saved dark choice never flashes light. */
export const themeBootScript = `try{if(localStorage.getItem("cy-theme")==="dark")document.documentElement.classList.add("cy-dark")}catch(e){}`;
