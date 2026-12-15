import { sharedFrameEnabled } from "@/app/lib/site-frame";
import { Header as LegacyHeader } from "./legacy-header";

export function Header() {
  if (sharedFrameEnabled) return null;
  return <LegacyHeader />;
}
