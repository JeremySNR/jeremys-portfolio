import type { FontsConfig } from "@/types";
import localFont from "next/font/local";

const heading = localFont({
  src: "../../public/broadcast/fonts/barlow-poster.woff2",
  variable: "--font-heading",
  display: "swap",
});
const body = localFont({
  src: [
    { path: "../../public/broadcast/fonts/hanken-regular.woff2", weight: "400" },
    { path: "../../public/broadcast/fonts/hanken-bold.woff2", weight: "700" },
  ],
  variable: "--font-body",
  display: "swap",
});
const code = localFont({
  src: "../../public/broadcast/fonts/jetbrains-mono.woff2",
  variable: "--font-code",
  preload: false,
  display: "swap",
});
const label = code;

export const fonts: FontsConfig = {
  heading: heading,
  body: body,
  label: label,
  code: code,
};
