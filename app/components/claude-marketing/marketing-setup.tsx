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
    ["ماذا لو لم يكن تتبّع الاستفسارات جاهزًا؟","تعتمد التقارير على البيانات المسجّلة بالفعل. نوضّح ما ينقص قبل تأكيد الطلب، ولا نفترض أن غياب الأحداث يعني عدم وجود استفسارات."],
    ["ماذا أحتاج لأستخدم الأداة بنفسي؟","حساب Google بصلاحية قراءة على Search Console وGA4، واشتراكًا في Claude. اشتراك Claude يُدفع مباشرة لشركة Anthropic ولا يدخل في سعر الإعداد. نرشدك في جلسة التسليم، ولا تحتاج خبرة برمجية."],
    ["إلى أين تذهب بياناتي؟","عند طرح سؤال، تُرسل الأرقام التي تقرأها الأداة من Search Console وGA4 إلى خدمة Claude لتحليلها. نعمل بصلاحية قراءة فقط ولا ننسخ بياناتك إلى أنظمتنا، ويمكنك إلغاء الوصول في أي وقت. راجع سياسة الخصوصية لدى Anthropic قبل البدء."]
  ]:[
    ["What do I get with the Claude Code setup?","We connect Google Search Console and Google Analytics 4 for one website with read-only access. You get three reports, one hands-on handover session and seven days of support for setup issues."],
    ["Do I need to share a password?","No. The connection uses your own account with limited permissions you approve. We review the data sources and show you how to revoke access at handover."],
    ["Are there monthly fees?","You pay once for setup and handover. There is no monthly connector fee. Your Claude plan and advertising budget are separate. Monthly campaign management is not included."],
    ["How is the audit different from implementation?","The audit covers up to 10 pages and one enquiry journey. We rank improvements without changing your account. The proposed implementation tier would also prepare a campaign and tracking changes for review in the same workspace, subject to separate tests and an agreed scope."],
    ["Can Claude Code launch my ads automatically?","No. Draft or paused campaigns and GTM edits are only proposed until each permission and action has been tested in a separate account. Activation, spending and publishing each require your explicit approval."],
    ["What if enquiry tracking is incomplete?","Reports use the data already recorded. We identify gaps before confirming the order. Missing events do not tell us that nobody enquired."],
    ["What do I need to use it myself?","A Google account with read access to Search Console and GA4, and a Claude subscription. The Claude plan is paid directly to Anthropic and is not part of the setup price. We guide you at handover and no coding is needed."],
    ["Where does my data go?","When you ask a question, the figures the tool reads from Search Console and GA4 are sent to the Claude service for analysis. We work with read-only access, do not copy your data into our systems, and you can revoke access at any time. Review Anthropic's privacy policy before you start."]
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
      <section className={s.info} aria-labelledby="what-title">
        <h2 id="what-title">{ar?"ما هو ربط Claude Code بـ GA4 وSearch Console؟":"What is connecting Claude Code to GA4 and Search Console?"}</h2>
        <p className={s.answer}>{ar?"هو إعداد لمرة واحدة نربط فيه بيانات موقعك في Google Search Console وGoogle Analytics 4 بأداة Claude Code للقراءة فقط. بعدها تسأل عن أداء موقعك بالعربي، وتحصل على إجابة مبنية على أرقامك أنت، وتعرف ما الذي يستحق التحسين أولًا.":"A one-time setup that connects your Google Search Console and Google Analytics 4 data to Claude Code with read-only access. Afterwards you ask about your site in plain language and get answers based on your own numbers, so you know what is worth improving first."}</p>
      </section>
      <section className={s.info} aria-labelledby="how-title">
        <h2 id="how-title">{ar?"كيف تسير الخطوات":"How it works"}</h2>
        <ol className={s.stepsList}>
          {(ar?[["ترسل رابط موقعك","وسؤالًا واحدًا تريد الإجابة عنه."],["نراجع جاهزية الحسابات","ونؤكد النطاق والسعر وموعد التسليم كتابيًا قبل أي دفع."],["نربط بصلاحية قراءة","على حسابك ووفق صلاحيات توافق عليها."],["جلسة تسليم","تجرّب فيها الأسئلة بنفسك، ثم تحصل على سبعة أيام دعم."]]:[["Send your website","and the one question you want answered."],["We check your accounts","and confirm scope, price and delivery date in writing before any payment."],["We connect read-only access","on your own account, with permissions you approve."],["Handover session","you try the questions yourself, then get seven days of support."]]).map(([t,d])=><li key={t}><strong>{t}</strong> {d}</li>)}
        </ol>
      </section>
      <section className={s.info} aria-labelledby="example-title">
        <h2 id="example-title">{ar?"مثال حقيقي من بيانات موقع تجاري":"A real example from a business website"}</h2>
        <p className={s.sub}>{ar?"من Search Console لموقع حقيقي، من 14 نوفمبر إلى 12 ديسمبر 2026. استعلامات تظهر في النتائج وتحتاج دفعة صغيرة لتصل للصفحة الأولى.":"From the Search Console of a real site, 14 November to 12 December 2026. Queries already visible in results that need a small push to reach the first page."}</p>
        <div className={s.tableWrap}><table className={s.table}>
          <thead><tr><th>{ar?"الاستعلام":"Query"}</th><th>{ar?"مرات الظهور":"Impressions"}</th><th>{ar?"متوسط الترتيب":"Avg. position"}</th></tr></thead>
          <tbody>{[["اختيار اسم تجاري","82","9.7"],["اسم تجاري غير محجوز","37","9.5"],["أتمتة عملية الحجز والمتابعة","33","9.5"]].map(([q,i,pos])=><tr key={q}><td>{q}</td><td>{i}</td><td>{pos}</td></tr>)}</tbody>
        </table></div>
        <p className={s.sub}>{ar?"الخلاصة التي يعطيك إياها التقرير: ابدأ بتحسين عنوان ووصف الصفحات التي ترتيبها قريب من الصفحة الأولى، قبل كتابة محتوى جديد.":"What the report tells you: start by improving the title and description of pages already close to page one, before writing new content."}</p>
      </section>
      <section className={s.info} aria-labelledby="growth-title">
        <h2 id="growth-title">{ar?"كيف تخدم هذه الأرقام نمو مشروعك؟":"How do these numbers help your business grow?"}</h2>
        <ul className={s.stepsList}>
          {(ar?["ترى ما يبحث عنه عملاؤك فعلًا قبل أن تكتب محتوى أو تنفق على إعلان.","تكتشف الصفحات القريبة من الصفحة الأولى فتحسّنها بأقل جهد وتكلفة.","تعرف أي الصفحات والقنوات تجلب استفسارات، وأيها يستهلك وقتك دون نتيجة.","تقرّر بالأرقام لا بالتخمين، وتعرف ما تبدأ به هذا الأسبوع."]:["See what your customers actually search for before you write content or pay for ads.","Find pages close to page one and improve them with the least effort and cost.","Know which pages and channels bring enquiries and which use your time for nothing.","Decide from numbers, not guesses, and know what to start with this week."]).map(t=><li key={t}>{t}</li>)}
        </ul>
        <p className={s.sub}>{ar?"التحسين يزيد فرص الظهور والنقر، لكننا لا نعد بترتيب معيّن أو بمبيعات.":"Improvements raise the chance of being seen and clicked. We do not promise a ranking or sales."} <Link href={prefix+"/guides/analyze-search-console-ga4-with-ai"}>{ar?"اقرأ الدليل الكامل ←":"Read the full guide →"}</Link></p>
      </section>
      <p className={s.legal}>{ar?"Claude وClaude Code علامتان تجاريتان لشركة Anthropic، وGoogle Analytics وSearch Console وGoogle Ads وTag Manager علامات تجارية لشركة Google. ديوانك وكالة مستقلة وغير تابعة لأي منهما.":"Claude and Claude Code are trademarks of Anthropic. Google Analytics, Search Console, Google Ads and Tag Manager are trademarks of Google. Dewank is an independent agency and is not affiliated with either."}</p>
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
