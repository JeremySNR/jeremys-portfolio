"use client";

import dynamic from "next/dynamic";

// Most essays and case studies contain no code. Load the syntax highlighter only for those that do.
export const CodeBlock = dynamic(() => import("@once-ui-system/core/modules").then((module) => module.CodeBlock));
