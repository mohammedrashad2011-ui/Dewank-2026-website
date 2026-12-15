import {createMetadata} from "@/app/lib/seo";
import MarketingSetup from "@/app/components/claude-marketing/marketing-setup";

export const metadata=createMetadata({
  title:"اعرف أين يضيع زوّارك: ربط Claude Code مع GA4 وSearch Console | ديوانك",
  description:"اربط Claude Code ببيانات موقعك للقراءة فقط. ٣ تقارير وجلسة تسليم ودعم ٧ أيام. قارن باقات التحليل وتشخيص التتبّع ونطاق التنفيذ المقترح.",
  path:"/offers/claude-code-marketing"
});

export default function Page(){return <MarketingSetup ar={true}/>}
