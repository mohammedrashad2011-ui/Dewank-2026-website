import {enMetadata} from "../../_en/metadata";
import MarketingSetup from "@/app/components/claude-marketing/marketing-setup";

export const metadata=enMetadata(
  "Claude Code setup for GA4 and Google Search Console",
  "Connect Claude Code to search and analytics for one website. Compare read-only reports, a tracking audit and proposed Google Ads and GTM implementation.",
  "/en/offers/claude-code-marketing"
);

export default function Page(){return <MarketingSetup ar={false}/>}
