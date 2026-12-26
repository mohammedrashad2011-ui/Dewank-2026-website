import type { Metadata } from "next";
import { ClaudeMdPage, text, toolPath } from "@/app/components/claude-md/tool-page";
import { enMetadata } from "../../_en/metadata";

export const metadata: Metadata = enMetadata(text.en.title, text.en.description, `/en${toolPath}`);
export default function Page() { return <ClaudeMdPage locale="en" />; }
