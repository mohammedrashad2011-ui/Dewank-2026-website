import {CrmOfferActions} from "@/app/components/crm-offer-actions";
import Link from "next/link";
import {crmVisible} from "@/app/lib/crm/capture-mode";
import {organizationId,siteUrl} from "@/app/lib/seo";
import {Setup} from "./setup";
import s from "./setup.module.css";
import "@/app/components/crm-contact-preview.css";

export default function MarketingSetup({ar}:{ar:boolean}){
  const prefix=ar?"":"/en";
  const url=siteUrl+prefix+"/offers/claude-code-marketing";
  const name=ar?"ربط Claude Code بأدوات التسويق والتحليلات":"Claude Code marketing and analytics setup";
  const faq=ar?[
    ["ماذا أستلم عند ربط Claude Code بموقعي؟","نربط موقعًا واحدًا بـ Google Search Console وGoogle Analytics 4 للقراءة فقط، ونجهّز ثلاثة تقارير. في جلسة التسليم تجرّب تشغيلها بنفسك، ثم تحصل على سبعة أيام دعم لمشكلات الإعداد."],
    ["هل أشارك كلمة المرور؟","لا. يتم الربط على حسابك وبصلاحيات محددة توافق عليها. نراجع معك مصادر البيانات وطريقة إلغاء الوصول عند التسليم."],
    ["هل توجد رسوم شهرية؟","تدفع مرة واحدة مقابل الإعداد والتسليم. لا توجد رسوم شهرية لأداة الربط. خطة Claude وميزانية الإعلانات منفصلتان، وإدارة الحملات الشهرية غير مشمولة."],
    ["ما الفرق بين التشخيص والتنفيذ؟","في التشخيص نراجع حتى ١٠ صفحات ومسار استفسار واحدًا ونرتّب فرص التحسين دون تعديل الحساب. التنفيذ المقترح يضيف تجهيز حملة وتعديلات تتبّع للمراجعة من نفس المكان، بعد اختبار منفصل وموافقتك على النطاق."],
    ["هل يطلق Claude Code الإعلانات تلقائيًا؟","لا. تجهيز المسودات أو الحملات المتوقفة وتعديلات GTM مقترح فقط إلى أن نختبر كل صلاحية وإجراء على حساب منفصل. التفعيل والإنفاق والنشر تتطلب موافقتك الصريحة لكل إجراء."],
    ["ماذا لو لم يكن تتبّع الاستفسارات جاهزًا؟","تعتمد التقارير على البيانات المسجّلة بالفعل. نوضّح ما ينقص قبل تأكيد الطلب، ولا نفترض أن غياب الأحداث يعني عدم وجود استفسارات."]
  ]:[
    ["What do I get with the Claude Code setup?","We connect Google Search Console and Google Analytics 4 for one website with read-only access. You get three reports, one hands-on handover session and seven days of support for setup issues."],
    ["Do I need to share a password?","No. The connection uses your own account with limited permissions you approve. We review the data sources and show you how to revoke access at handover."],
    ["Are there monthly fees?","You pay once for setup and handover. There is no monthly connector fee. Your Claude plan and advertising budget are separate. Monthly campaign management is not included."],
    ["How is the audit different from implementation?","The audit covers up to 10 pages and one enquiry journey. We rank improvements without changing your account. The proposed implementation tier would also prepare a campaign and tracking changes for review in the same workspace, subject to separate tests and an agreed scope."],
    ["Can Claude Code launch my ads automatically?","No. Draft or paused campaigns and GTM edits are only proposed until each permission and action has been tested in a separate account. Activation, spending and publishing each require your explicit approval."],
    ["What if enquiry tracking is incomplete?","Reports use the data already recorded. We identify gaps before confirming the order. Missing events do not tell us that nobody enquired."]
  ];
  const schema={"@context":"https://schema.org","@graph":[
    {"@type":"Service","@id":url+"#service",name,url,description:faq[0][1],provider:{"@id":organizationId}},
    {"@type":"FAQPage","@id":url+"#faq",inLanguage:ar?"ar":"en",mainEntity:faq.map(([question,text])=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text}}))},
    {"@type":"BreadcrumbList",itemListElement:[[ar?"الرئيسية":"Home",siteUrl+(prefix||"/")],[ar?"العروض":"Offers",siteUrl+prefix+"/offers"],[name,url]].map(([label,item],i)=>({"@type":"ListItem",name:label,item,position:i+1}))}
  ]};
  return <main className={s.page} id="main-content" dir={ar?"rtl":"ltr"} lang={ar?"ar":"en"}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <div className={s.wrap}>
      <nav className={s.crumb} aria-label={ar?"مسار الصفحة":"Breadcrumb"}>
        <Link href={prefix||"/"}>{ar?"الرئيسية":"Home"}</Link> / <Link href={prefix+"/offers"}>{ar?"العروض":"Offers"}</Link> / <bdi>Claude Code</bdi>
      </nav>
      <Setup ar={ar}/>
      <section className={s.faq} id="faq">
        <div><h2>{ar?"قبل ما تطلب الربط":"Before you connect"}</h2>
          <p>{ar?"أرسل رابط موقعك وحدّد السؤال الذي تريد الإجابة عنه. نراجع جاهزية الحسابات ونؤكّد السعر والنطاق قبل الدفع.":"Send your website and the question you want answered. We check your accounts are ready and confirm scope and price before payment."}</p>
          <a href="#plans">{ar?"اختر باقتك ↑":"Choose a plan ↑"}</a>
        </div>
        <div>{faq.map(([question,answer],i)=><details key={question} open={i===0}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>
      {crmVisible && <section className={`offer-final-cta ${s.contact}`}>
        <h2>{ar?"محتاج مساعدة في اختيار الباقة؟":"Need help choosing a plan?"}</h2>
        <CrmOfferActions enabled={crmVisible} locale={ar?"ar":"en"} offer="claude-code-marketing">
          <a className={s.cta} href={"https://wa.me/97339066649?text="+encodeURIComponent(ar?"أحتاج مساعدة في اختيار باقة ربط Claude Code بأدوات التسويق.":"Help me choose a Claude Code marketing setup plan.")} target="_blank" rel="noopener noreferrer">{ar?"اسألنا على واتساب":"Ask us on WhatsApp"}</a>
        </CrmOfferActions>
      </section>}
    </div>
  </main>;
}
