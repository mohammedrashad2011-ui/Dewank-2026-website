import type { Metadata } from "next";
import { ClaudeMdPage, text, toolPath } from "@/app/components/claude-md/tool-page";
import { createMetadata } from "@/app/lib/seo";

export const metadata: Metadata = createMetadata({ title: text.ar.title, description: text.ar.description, path: toolPath, keywords: ["ملف CLAUDE.md", "كلود", "تعليمات Claude بالعربي", "الذكاء الاصطناعي للمشاريع الصغيرة"] });
export default function Page() { return <ClaudeMdPage locale="ar" />; }
