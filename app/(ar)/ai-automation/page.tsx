import Decision from "@/app/components/sculpted/decision";
import { serviceGuide } from "@/app/components/sculpted/decision-data";
import { sharedFrameEnabled } from "@/app/lib/site-frame";
import { BookingExample } from "@/app/components/sculpted/booking-example";
import "@/app/components/sculpted/automation-services.css";
import type { Metadata } from "next";
import Link from "next/link";
import { Footer, Header } from "../../components/site-shell";
import { createMetadata, organizationId, siteUrl, servedMarkets } from "../../lib/seo";
import { InlineOfferPrice } from "../offers/inline-offer-price";
import "./ai-automation.css";

const title = "أتمتة الأعمال بالذكاء الاصطناعي في السعودية: الحجز والمتابعة | ديوانك";
const description = "أتمتة الأعمال بالذكاء الاصطناعي للشركات في السعودية: أتمتة عملية الحجز والمتابعة والمبيعات وخدمة العملاء عبر واتساب وCRM، في سير عمل واضح وقابل للقياس.";

export const metadata: Metadata = createMetadata({
  title,
  description,
  path: "/ai-automation",
  keywords: [
    "أتمتة الأعمال بالذكاء الاصطناعي",
    "أتمتة العمليات بالذكاء الاصطناعي",
    "أتمتة الأعمال",
    "أتمتة العمليات",
    "أتمتة التسويق",
    "أتمتة المبيعات",
    "حلول الذكاء الاصطناعي للشركات",
    "أتمتة خدمة العملاء",
    "أتمتة الطلبات",
    "أتمتة واتساب",
    "CRM Automation",
    "AI Automation السعودية",
    "Workflow Automation",
    "وكلاء الذكاء الاصطناعي",
  ],
});

const useCases = [
  {
    number: "01",
    title: "واتساب وخدمة العملاء",
    text: "استقبال الاستفسار، جمع البيانات الأساسية، تصنيف الطلب، إرسال الرد المناسب ثم تحويل الحالات التي تحتاج موظفًا إلى الشخص الصحيح.",
  },
  {
    number: "02",
    title: "التأهيل والمتابعة",
    text: "تأهيل الـLead حسب شروط واضحة، تسجيله في CRM، إنشاء مهمة للفريق، وإطلاق متابعة أو تذكير عند غياب الرد.",
  },
  {
    number: "03",
    title: "الطلبات والعمليات",
    text: "ربط النماذج والطلبات والأنظمة الداخلية، تحديث الحالات تلقائيًا، إرسال التنبيهات وإنشاء تقارير تساعد الإدارة على رؤية ما يحدث.",
  },
];

const workflow = [
  ["يدخل العميل", "رسالة واتساب أو نموذج أو Lead من حملة."],
  ["يتم التأهيل", "أسئلة وقواعد أو AI لتحديد نوع الطلب والأولوية."],
  ["يُحدّث CRM", "حفظ البيانات والحالة والمصدر والمسؤول عن المتابعة."],
  ["تبدأ المتابعة", "تذكير أو رسالة أو مهمة للفريق حسب حالة العميل."],
  ["تظهر النتيجة", "حجز أو طلب أو تحويل لموظف مع سجل واضح للرحلة."],
];

const faqItems = [
  ["ما المقصود بأتمتة الأعمال بالذكاء الاصطناعي؟", "هي ربط خطوات العمل والبيانات والأدوات في سير واضح، مع استخدام الذكاء الاصطناعي فقط عندما يضيف فهمًا أو تصنيفًا أو قرارًا لا تكفي له القواعد التقليدية."],
  ["ما هي منصة الأتمتة المناسبة لشركتي؟", "لا توجد منصة واحدة تناسب الجميع. تعتمد الإجابة على العملية التي تريد أتمتتها، وعلى واتساب والـCRM وأدوات الفريق الحالية، وعلى حجم الرسائل والطلبات. نبدأ بتحديد العملية ثم نختار الأداة الأبسط التي تؤديها، بدل اختيار منصة أولًا ثم البحث لها عن استخدام."],
  ["كيف تتم أتمتة عملية الحجز والمتابعة؟", "نرسم رحلة العميل من أول رسالة حتى الحجز: تأهيل بأسئلة قصيرة، عرض المواعيد المتاحة، تسجيل الحجز في الـCRM أو الجدول، ثم تذكير قبل الموعد ومتابعة بعده. الحالات الاستثنائية تتحول إلى موظف مع سجل المحادثة."],
  ["كيف تساعد أتمتة المبيعات في متابعة العملاء المحتملين؟", "تمنع أن يبقى عميل بلا رد: تصنّف الطلب عند وصوله، وتسجله في الـCRM مع مصدره، وتذكّر الفريق أو ترسل متابعة في توقيت محدد. أما السعر الخاص والتفاوض فيبقيان بيد فريق المبيعات."],
  ["هل كل عملية تحتاج ذكاء اصطناعي؟", "لا. بعض العمليات تعمل أفضل بقواعد ثابتة وأتمتة تقليدية لأنها أبسط وأقل تكلفة وأسهل في المراجعة. نستخدم AI عندما توجد فائدة حقيقية من فهم النص أو التصنيف أو التلخيص أو اتخاذ قرار ضمن حدود واضحة."],
  ["ما العمليات التي يمكن أتمتها؟", "التأهيل، المتابعة، التذكير، تحديث CRM، توزيع الطلبات، إنشاء المهام، تقارير الإدارة، وبعض خطوات خدمة العملاء والطلبات حسب نظام الشركة."],
  ["هل يمكن ربط واتساب وCRM؟", "نعم في كثير من الحالات، حسب مزود واتساب والـCRM والتكاملات المتاحة. نراجع الأدوات الحالية قبل تحديد طريقة الربط."],
  ["هل الأتمتة تستبدل الموظفين؟", "الهدف الأساسي هو إزالة المهام المتكررة وتقليل ضياع الطلبات، مع إبقاء الحالات الحساسة والاستثناءات والقرارات المهمة بيد الفريق."],
  ["كيف تبدأون مشروع الأتمتة؟", "نبدأ بعملية واحدة واضحة ومؤثرة، نرسم خطواتها الحالية، نحدد نقاط الخطأ والتكرار، ثم نبني نسخة قابلة للاختبار قبل توسيع النظام."],
  ["ما الفرق بين وكيل الذكاء الاصطناعي وأتمتة سير العمل؟", "أتمتة سير العمل تنفّذ خطوات محددة مسبقًا بالترتيب نفسه. أما وكيل الذكاء الاصطناعي فيقرر النموذج فيه الخطوة التالية والأدوات المستخدمة لتحقيق هدف. ننصح غالبًا بالبدء بسير عمل واضح، وإضافة الذكاء الاصطناعي في الخطوة التي تحتاج فهمًا، ولا ننتقل إلى وكيل إلا عند الحاجة وبحدود ومراقبة واضحة."],
  ["هل يستطيع الذكاء الاصطناعي اتخاذ القرارات وحده؟", "في الأمور الروتينية المحددة قد يصنّف أو يلخّص أو يقترح. أما الأسعار الخاصة والشكاوى الحساسة والموافقات وأي قرار تترتب عليه التزامات فتبقى بيد موظف مسؤول، مع تحويل واضح للحالة وسجل بما حدث."],
  ["ما الفرق بين أتمتة الأعمال وأتمتة التسويق؟", "أتمتة التسويق جزء من أتمتة الأعمال: تتعامل مع النماذج والحملات ومتابعة العملاء المحتملين. أما أتمتة الأعمال فتشمل أيضًا المبيعات وخدمة العملاء والطلبات والتقارير. نبدأ غالبًا من النقطة التي يضيع فيها العميل، وكثيرًا ما تكون بين التسويق والمبيعات."],
  ["من أين أبدأ إذا كانت الميزانية محدودة؟", "ابدأ بعملية واحدة تتكرر يوميًا ويضيع فيها عملاء، مثل الرد على واتساب وتأهيل العملاء وتحويلهم للموظف. لهذا صممنا باقة واتساب أوتوميشن Starter كبداية محددة النطاق وسعر معلن، ثم يتوسع النظام بعد أن يثبت أثره."],
  ["كيف أربط الذكاء الاصطناعي بأدوات الأتمتة؟", "نحدد أولًا ما الذي يشغّل العملية، كرسالة واتساب أو نموذج، ثم نمرر الرسالة إلى خطوة الذكاء الاصطناعي لتصنيفها أو تلخيصها بصيغة منظمة، وبعدها تنفّذ أداة الأتمتة الإجراء في الـCRM أو التنبيهات. الربط يتم عبر تكاملات الأداة أو الـAPI أو الـWebhooks، ونضيف سجلًا ونقطة تسليم للموظف عند أي حالة غير واضحة."],
  ["ما أمثلة أتمتة سير العمل بالذكاء الاصطناعي؟", "تصنيف رسائل واتساب الواردة وتسجيلها في الـCRM، تلخيص المحادثة للموظف قبل الاتصال، استخراج بيانات الطلب من رسالة حرة وتحويلها إلى حقول، إرسال متابعة عند غياب الرد، وتجهيز تقرير أسبوعي بالاستثناءات. تجد التفاصيل في قسم الأمثلة أعلاه."],
  ["ماذا عن خصوصية بيانات العملاء في الأتمتة؟", "تمر عبر الأنظمة بيانات شخصية مثل الأسماء والأرقام والرسائل، وتحكمها في السعودية أحكام نظام حماية البيانات الشخصية. نراجع معك البيانات التي ستمر عبر كل أداة وأين تُخزَّن، وننصحك بمراجعة مستشار قانوني مؤهل لمتطلبات نشاطك."],
];

export default function AiAutomationPage() {
  const url = `${siteUrl}/ai-automation`;
  const whatsappHref = "https://wa.me/97339066649?text=" + encodeURIComponent("مرحبًا ديوانك، أريد مناقشة أتمتة عملية داخل شركتي. العملية الحالية هي: ");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "أتمتة الأعمال بالذكاء الاصطناعي",
        description,
        url,
        provider: { "@id": organizationId },
        areaServed: servedMarkets,
        serviceType: ["AI Automation", "Workflow Automation", "CRM Automation", "Customer Service Automation"],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqItems.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  const map = (
    <div className="ai-hero-map" aria-hidden="true">
      <div className="ai-node ai-node-main">AI</div>
      <div className="ai-node ai-node-a">واتساب</div>
      <div className="ai-node ai-node-b">CRM</div>
      <div className="ai-node ai-node-c">مبيعات</div>
      <div className="ai-node ai-node-d">تقارير</div>
      <i/><i/><i/><i/>
    </div>
  );
  return (
    <main data-automation-service={sharedFrameEnabled ? "ai" : undefined} className="ai-page">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="ai-hero shell">
        <div className="ai-hero-copy">
          <span className="ai-label">AI AUTOMATION / BUSINESS WORKFLOWS</span>
          <h1>أتمتة العمليات والأعمال بالذكاء الاصطناعي<br/><em>دون أن تضيف AI إلى الفوضى</em></h1>
          <p>نحلل العملية أولًا، ثم نربط واتساب وCRM والمبيعات وخدمة العملاء والعمليات داخل سير عمل واضح يقلل التكرار وضياع العملاء ويجعل المتابعة أسرع وأسهل في القياس.</p>
          <div className="ai-actions">
            <a className="button primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">ناقش عملية تريد أتمتتها <span>↗</span></a>
            <Link className="button secondary" href="/whatsapp-automation">شاهد أتمتة واتساب وCRM</Link>
          </div>
          <div className="ai-proof-strip" aria-label="أهم استخدامات الأتمتة">
            <span>واتساب</span><span>CRM</span><span>Lead Qualification</span><span>Follow-up</span><span>Operations</span>
          </div>
        </div>
        {sharedFrameEnabled ? <BookingExample ar={true}>{map}</BookingExample> : map}
      </section>
      {sharedFrameEnabled && <Decision ar={true} data={serviceGuide("ai-automation", true)} />}

      <section className="ai-answer shell" id="quick-answer">
        <span className="ai-label">QUICK ANSWER</span>
        <h2>ما الذي نقصده بأتمتة العمليات والأعمال بالذكاء الاصطناعي؟</h2>
        <p><strong>هي ربط خطوات العمل في سير واضح لشركتك، واستخدام الذكاء الاصطناعي فقط في الخطوة التي تحتاج فهمًا أو تصنيفًا أو تلخيصًا.</strong> نخدم الشركات في السعودية ودول الخليج، ونبدأ بعملية واحدة ذات أثر واضح، ونبقي القرارات الحساسة والاستثناءات بيد الفريق.</p>
        <p>إذا كنت تقارن بين «وكيل ذكاء اصطناعي» وأتمتة تقليدية، فاقرأ <Link className="ai-link" href="/guides/ai-agent-vs-workflow-automation">الفرق بين وكيل الذكاء الاصطناعي وأتمتة سير العمل</Link> قبل أن تقرر.</p>
      </section>

      <section className="ai-usecases shell">
        <div className="ai-section-head">
          <span className="ai-label">USE CASES</span>
          <h2>أين تدخل الأتمتة فعلًا؟<br/><em>في النقاط التي يضيع فيها الوقت أو العميل</em></h2>
          <p>بدل شراء أدوات أكثر، نبدأ من العملية نفسها ونختار أقل نظام يحقق النتيجة المطلوبة.</p>
        </div>
        <div className="ai-usecase-grid">
          {useCases.map((item) => <article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>
      </section>

      <section className="ai-departments shell" id="by-department" aria-labelledby="ai-dept-title">
        <div className="ai-section-head compact">
          <span className="ai-label">BY DEPARTMENT</span>
          <h2 id="ai-dept-title">ما الذي يمكن أتمتته في شركتك؟</h2>
        </div>
        <div className="ai-dept-wrap"><table className="ai-dept-table">
          <thead><tr><th scope="col">القسم</th><th scope="col">أتمتة بقواعد ثابتة</th><th scope="col">أين يضيف الذكاء الاصطناعي</th></tr></thead>
          <tbody>
            <tr><th scope="row">أتمتة المبيعات</th><td>تسجيل العميل المحتمل في CRM، توزيعه على المسؤول، وتذكير المتابعة عند غياب الرد.</td><td>تصنيف جدية العميل من رسالته وتلخيص المحادثة قبل الاتصال.</td></tr>
            <tr><th scope="row">أتمتة التسويق</th><td>نقل بيانات النماذج والحملات إلى CRM، رسائل متابعة حسب مصدر العميل، وتقارير المصادر.</td><td>تصنيف الاستفسارات حسب الاهتمام واقتراح الرد المناسب.</td></tr>
            <tr><th scope="row">خدمة العملاء وواتساب</th><td>الرد على الأسئلة المتكررة، جمع البيانات الأساسية، والتحويل للموظف المناسب.</td><td>فهم نية الرسالة وتوجيهها، وتلخيص الحالة للموظف.</td></tr>
            <tr><th scope="row">الطلبات والعمليات</th><td>تحديث حالة الطلب، التنبيهات، وإنشاء المهام للفريق.</td><td>استخراج البيانات من الرسائل والنماذج غير المنظمة.</td></tr>
            <tr><th scope="row">الإدارة والتقارير</th><td>تقارير دورية عن الطلبات والمصادر ونقاط التوقف.</td><td>تلخيص ما حدث خلال الأسبوع وإبراز الاستثناءات.</td></tr>
          </tbody>
        </table></div>
      </section>

      <section className="ai-workflow shell">
        <div className="ai-section-head compact">
          <span className="ai-label">WORKFLOW EXAMPLE</span>
          <h2>أتمتة عملية الحجز والمتابعة<br/><em>من أول رسالة حتى الحجز أو الطلب</em></h2>
        </div>
        <div className="ai-flow">
          {workflow.map(([heading, text], index) => <article key={heading}><span>0{index + 1}</span><div><h3>{heading}</h3><p>{text}</p></div></article>)}
        </div>
      </section>

      <section className="ai-workflow shell" aria-labelledby="ai-booking-title">
        <div className="ai-section-head compact">
          <span className="ai-label">BOOKING AND FOLLOW-UP</span>
          <h2 id="ai-booking-title">بعد الحجز<br/><em>المتابعة لا تنتهي عند التأكيد</em></h2>
        </div>
        <div className="ai-flow">
          <article><span>01</span><div><h3>تأكيد فوري</h3><p>رسالة تحمل الموعد أو الطلب، ويُسجَّل في النظام بالحالة الصحيحة.</p></div></article>
          <article><span>02</span><div><h3>تذكير وتعديل الموعد</h3><p>تذكير بالوقت الذي يحدده النشاط، والرد عليه يؤكد الموعد أو يفتح تعديله.</p></div></article>
          <article><span>03</span><div><h3>متابعة عند عدم الحضور أو الرد</h3><p>رسالة متابعة واحدة تعرض إعادة الجدولة، ثم تنتقل الحالة إلى موظف إن لم يرد العميل.</p></div></article>
          <article><span>04</span><div><h3>حالة لا تحسمها القواعد</h3><p>سعر خاص أو طلب غير معتاد يصل إلى فريقك مع ملخص قصير للمحادثة، ويبقى القرار عنده.</p></div></article>
        </div>
      </section>

      <section className="ai-workflow shell" id="connect-ai-to-automation" aria-labelledby="ai-connect-title">
        <div className="ai-section-head compact">
          <span className="ai-label">CONNECTING AI TO AUTOMATION</span>
          <h2 id="ai-connect-title">كيف تربط الذكاء الاصطناعي بأدوات الأتمتة؟<br/><em>خمس حلقات بترتيب ثابت</em></h2>
          <p>الذكاء الاصطناعي لا يعمل وحده داخل العملية. هو حلقة واحدة بين مشغّل وإجراء، وكلما كانت الحلقات محددة كان النظام أسهل في الاختبار والمراجعة.</p>
        </div>
        <div className="ai-flow">
          <article><span>01</span><div><h3>المشغّل</h3><p>حدث يبدأ العملية: رسالة واتساب، نموذج على الموقع، أو Lead من حملة.</p></div></article>
          <article><span>02</span><div><h3>تجهيز البيانات</h3><p>أداة الأتمتة تجمع الاسم والمصدر ونص الرسالة، وتستبعد ما لا يلزم قبل أن يصل إلى النموذج.</p></div></article>
          <article><span>03</span><div><h3>خطوة الذكاء الاصطناعي</h3><p>تصنيف النية أو تلخيص المحادثة أو استخراج بيانات الطلب، والمخرج حقول محددة وليس نصًا حرًا.</p></div></article>
          <article><span>04</span><div><h3>الإجراء</h3><p>تحديث الـCRM، إنشاء مهمة، إرسال تنبيه أو رد جاهز، عبر تكاملات الأداة أو الـAPI أو الـWebhooks.</p></div></article>
          <article><span>05</span><div><h3>السجل والتسليم</h3><p>كل خطوة تُسجَّل، والحالة غير الواضحة تذهب إلى موظف مع ملخص بدل أن يقرر النظام وحده.</p></div></article>
        </div>
      </section>

      <section className="ai-usecases shell" id="workflow-examples" aria-labelledby="ai-examples-title">
        <div className="ai-section-head compact">
          <span className="ai-label">WORKFLOW EXAMPLES</span>
          <h2 id="ai-examples-title">أمثلة على أتمتة سير العمل بالذكاء الاصطناعي</h2>
          <p>أربعة أمثلة نبدأ بها غالبًا، وكل واحد منها يمكن اختباره على عملية واحدة قبل التوسع.</p>
        </div>
        <div className="ai-usecase-grid">
          <article><span>01</span><h3>تصنيف الرسائل الواردة</h3><p>يقرأ النموذج رسالة واتساب ويحدد هل هي استفسار سعر أو طلب حجز أو شكوى، ثم تسجّل الأداة الحالة في الـCRM وتوجّهها للشخص المناسب.</p></article>
          <article><span>02</span><h3>تلخيص المحادثة للموظف</h3><p>قبل أن يتصل الموظف بالعميل يجد ملخصًا من سطرين: ماذا طلب العميل، وما الذي رُدّ عليه، وما الخطوة المتبقية.</p></article>
          <article><span>03</span><h3>استخراج بيانات الطلب</h3><p>من رسالة حرة مثل «أريد موعدًا الخميس لشخصين» يستخرج النظام الخدمة والتاريخ والعدد، ويعبئها في الحقول بدل نسخها يدويًا.</p></article>
          <article><span>04</span><h3>متابعة عند غياب الرد</h3><p>إذا لم يرد العميل بعد المدة المحددة ترسل الأداة رسالة متابعة واحدة، ثم تنقل الحالة إلى موظف إن بقي الصمت.</p></article>
        </div>
        <p>تريد أن ترى الرحلة كاملة؟ اقرأ <Link className="ai-link" href="/guides/whatsapp-crm-automation">كيف تعمل أتمتة واتساب مع CRM</Link>.</p>
      </section>

      <section className="ai-logic shell">
        <div className="ai-logic-copy">
          <span className="ai-label">AI OR AUTOMATION?</span>
          <h2>ليس كل شيء يحتاج AI</h2>
          <p>القاعدة البسيطة: إذا كان القرار ثابتًا وواضحًا فغالبًا تكفي Automation عادية. وإذا احتاج النظام إلى فهم نص أو تصنيف نية أو تلخيص أو التعامل مع مدخلات متغيرة، فقد يضيف AI قيمة حقيقية.</p>
        </div>
        <div className="ai-logic-grid">
          <article><small>Automation عادية</small><h3>قواعد ثابتة</h3><p>إرسال تنبيه، تحديث CRM، إنشاء مهمة، نقل بيانات، تذكير بعد مدة محددة.</p></article>
          <article><small>AI Automation</small><h3>فهم وتصنيف</h3><p>فهم رسالة العميل، تصنيف الطلب، تلخيص المحادثة، اقتراح الرد أو توجيه الحالة.</p></article>
          <article><small>Human-in-the-loop</small><h3>قرار يحتاج إنسان</h3><p>الشكاوى الحساسة، الموافقات، التفاوض، الاستثناءات والقرارات ذات المخاطر الأعلى.</p></article>
        </div>
      </section>

      <section className="ai-logic ai-agents shell" id="agent-vs-workflow">
        <div className="ai-logic-copy">
          <span className="ai-label">AGENT VS WORKFLOW</span>
          <h2>وكيل ذكاء اصطناعي أم سير عمل؟</h2>
          <p>تفرّق Anthropic بين سير العمل، حيث تُنسَّق النماذج والأدوات عبر مسارات محددة مسبقًا، والوكيل الذي يوجّه النموذج فيه عملياته واستخدامه للأدوات بنفسه. وتنصح بالبدء بأبسط حل ممكن وعدم زيادة التعقيد إلا عند الحاجة. <Link className="ai-link" href="/guides/ai-agent-vs-workflow-automation">اقرأ الدليل الكامل</Link>.</p>
        </div>
        <div className="ai-logic-grid">
          <article><small>Workflow</small><h3>مسار محدد مسبقًا</h3><p>خطوات مكتوبة تنفَّذ بالترتيب نفسه كل مرة. أسهل في الاختبار والمراجعة، وهي الأنسب لمعظم العمليات المتكررة.</p></article>
          <article><small>AI Agent</small><h3>نموذج يقرر الخطوة التالية</h3><p>يختار الأدوات والخطوات لتحقيق هدف. يناسب المهام المتغيرة، لكنه يحتاج حدودًا وسجلات ومراقبة أكبر.</p></article>
          <article><small>Human-in-the-loop</small><h3>نقاط تسليم للموظف</h3><p>أيًّا كان الاختيار، تبقى الأسعار الخاصة والشكاوى الحساسة والموافقات بيد موظف مسؤول.</p></article>
        </div>
      </section>

      <section className="ai-outcomes shell">
        <div className="ai-section-head">
          <span className="ai-label">BUSINESS OUTCOMES</span>
          <h2>الهدف ليس «بناء بوت»<br/><em>الهدف أن تعمل العملية بشكل أفضل</em></h2>
        </div>
        <div className="ai-outcome-grid">
          <article><strong>رد أسرع</strong><p>يصل الاستفسار للخطوة الصحيحة بدل انتظار النقل اليدوي.</p></article>
          <article><strong>متابعة أقل ضياعًا</strong><p>كل Lead له حالة ومصدر ومسؤول وخطوة تالية واضحة.</p></article>
          <article><strong>بيانات أنظف</strong><p>تقليل النسخ واللصق والأخطاء بين الأدوات المختلفة.</p></article>
          <article><strong>رؤية إدارية أوضح</strong><p>تعرف أين تتوقف الطلبات وأين يحتاج النظام تدخلًا.</p></article>
        </div>
      </section>

      <section className="ai-bridge shell">
        <div>
          <span className="ai-label">ابدأ بعملية واحدة</span>
          <h2>هل لديك خطوة تتكرر كل يوم؟<br/><em>غالبًا هي نقطة البداية</em></h2>
          <p>أرسل لنا العملية كما تعمل الآن، حتى لو كانت فوضوية. نراجع أين يضيع الوقت، وما الذي يمكن أتمتته، وما الذي يجب أن يبقى بيد الموظف.</p>
          <p>تريد بداية محددة النطاق؟ <Link href="/offers/whatsapp-automation-starter">باقة واتساب أوتوميشن Starter</Link> تبدأ من <InlineOfferPrice offerKey="whatsapp-automation-starter" />: رد آلي يجمع بيانات العميل ويؤهله ثم يحوّله للموظف.</p>
        </div>
        <a className="button primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">أرسل العملية على واتساب <span>↗</span></a>
      </section>

      <section className="ai-related shell">
        <div className="ai-section-head compact">
          <span className="ai-label">RELATED SOLUTIONS</span>
          <h2>إذا كانت المشكلة أوضح من كلمة “AI”</h2>
        </div>
        <div className="ai-related-grid">
          <Link href="/whatsapp-automation"><small>واتساب + CRM</small><h3>أتمتة واتساب وخدمة العملاء</h3><p>إذا كانت أكبر نقطة تسرب لديك في الرسائل أو التأهيل أو الحجز أو المتابعة.</p><span>راجع الخدمة ←</span></Link>
          <Link href="/guides/whatsapp-crm-automation"><small>دليل عملي</small><h3>كيف تعمل أتمتة واتساب مع CRM؟</h3><p>افهم الرحلة قبل شراء الأدوات أو بناء النظام.</p><span>اقرأ الدليل ←</span></Link>
          <Link href="/website-design"><small>مواقع + تكاملات</small><h3>ربط الموقع بالعمليات</h3><p>نماذج، حجوزات، CRM وتتبع داخل رحلة واحدة.</p><span>راجع المواقع ←</span></Link>
        </div>
      </section>

      <section className="ai-faq shell" id="faq">
        <span className="ai-label">FAQ</span>
        <h2>أسئلة قبل بناء الأتمتة</h2>
        <div>{faqItems.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="ai-final shell">
        <span className="ai-label">NEXT STEP</span>
        <h2>لا تبدأ من الأداة<br/><em>ابدأ من العملية</em></h2>
        <p>أخبرنا ماذا يحدث من لحظة دخول العميل أو الطلب إلى لحظة الإغلاق، وسنحدد أين تستحق الأتمتة الاستثمار.</p>
        <a className="button primary" href={whatsappHref} target="_blank" rel="noopener noreferrer">ناقش الأتمتة مع ديوانك <span>↗</span></a>
      </section>

      <Footer />
    </main>
  );
}
