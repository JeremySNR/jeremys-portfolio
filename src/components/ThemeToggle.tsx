"use client";

import { useEffect, useState } from "react";
import { useTheme } from "@once-ui-system/core/contexts";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const next = resolvedTheme === "dark" ? "light" : "dark";
  return (
    <button type="button" className="theme-toggle" onClick={() => setTheme(next)} aria-label={mounted ? `Switch to ${next} mode` : "Switch colour theme"}>
      <HiOutlineSun aria-hidden="true" className="theme-sun" />
      <HiOutlineMoon aria-hidden="true" className="theme-moon" />
    </button>
  );
}
