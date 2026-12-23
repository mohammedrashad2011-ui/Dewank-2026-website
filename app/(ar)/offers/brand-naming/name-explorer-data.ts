// Illustrative names for the interactive explorer. They show how a name leads to a direction and are labelled on the
// page as creative examples, not client work. The product pictures are rendered locally with the site's own font.
type Text = { ar: string; en: string };
export type ExplorerName = {
  id: string;
  latin: string;
  arabic: string;
  brief: 0 | 1;
  note: Text;
  meaning: Text;
  story: Text;
  personality: Text;
  direction: Text;
  line?: Text;
  application: Text;
  palette: { hex: string; label: Text }[];
  wall: string;
  ink: string;
};

export const explorerBriefs = [
  {
    title: { ar: "مقهى مختص", en: "Specialty café" },
    text: { ar: "مقهى مختص في الرياض · جمهور شاب · يخطط لفتح فروع", en: "Specialty coffee shop in Riyadh · young audience · planning more branches" },
  },
  {
    title: { ar: "علامة منزلية", en: "Homeware brand" },
    text: { ar: "علامة منزلية معاصرة · قطع يومية هادئة · تغليف يُحتفظ به", en: "Contemporary homeware brand · calm everyday pieces · packaging worth keeping" },
  },
] as const;

export const explorerNames: ExplorerName[] = [
  {
    id: "samar", latin: "SAMAR", arabic: "سَمار", brief: 0,
    note: { ar: "طابع ليلي هادئ للضيافة", en: "A calm evening mood for hospitality" },
    meaning: { ar: "مستوحى من السَّمَر: حديث المساء وجلساته.", en: "Inspired by samar, the Arabic word for evening talk and company." },
    story: { ar: "يناسب مقهى يركّز على الجلسات المسائية. هل يناسب تجربة الصباح أيضًا؟", en: "Samar suggests evenings together. Would it suit the morning experience too?" },
    personality: { ar: "دافئ، هادئ، مضياف", en: "Warm, calm, hospitable" },
    direction: { ar: "هلال بسيط وألوان مسائية عميقة", en: "A simple crescent and deep evening colours" },
    application: { ar: "كوب قهوة وعلبة تجريبية", en: "Sample cup and coffee box" },
    palette: [
      { hex: "#3A1A2E", label: { ar: "باذنجاني", en: "Aubergine" } },
      { hex: "#C77B4A", label: { ar: "نحاس", en: "Copper" } },
      { hex: "#F3E3D0", label: { ar: "عاجي دافئ", en: "Warm ivory" } },
    ],
    wall: "#f0b391", ink: "#3a1a2e",
  },
  {
    id: "wahaj", latin: "WAHAJ", arabic: "وَهَج", brief: 0,
    note: { ar: "حضور دافئ وسهل النطق", en: "A warm presence, easy to say" },
    meaning: { ar: "الوهج: ضوء الشيء وحرارته.", en: "The Arabic word for glow: light and heat together." },
    story: { ar: "يربط وهج القهوة بالدفء. جرّب نطق الاسم عند الطلب وتخيّل شكله على الكوب.", en: "Wahaj evokes warmth. Say it at the counter and picture it on a takeaway cup." },
    personality: { ar: "نشيط، مشرق، واثق", en: "Lively, bright, confident" },
    direction: { ar: "شمس هندسية ولون واحد قوي", en: "A geometric sun and one strong colour" },
    application: { ar: "كوب قهوة وعلبة تجريبية", en: "Sample cup and coffee box" },
    palette: [
      { hex: "#C43A0E", label: { ar: "جمر", en: "Ember" } },
      { hex: "#F2B25C", label: { ar: "كهرماني", en: "Amber" } },
      { hex: "#FFF1DC", label: { ar: "كريمي", en: "Cream" } },
    ],
    wall: "#f4c286", ink: "#7a2205",
  },
  {
    id: "najd", latin: "NAJD", arabic: "نَجد", brief: 0,
    note: { ar: "جذر محلي قابل للتوسع", en: "A local root that can scale" },
    meaning: { ar: "النجد: ما ارتفع من الأرض، ومنه اسم المنطقة.", en: "Arabic for highland, and the name of the central region." },
    story: { ar: "يستحضر هوية المكان. جرّب الاسم مع أسماء الفروع خارج الرياض.", en: "Najd evokes a sense of place. Try it alongside branch names outside Riyadh." },
    personality: { ar: "أصيل، راسخ، كريم", en: "Rooted, steady, generous" },
    direction: { ar: "خطوط طبقات الأرض ودرجات الطين", en: "Layered land contours and clay tones" },
    application: { ar: "كوب قهوة وعلبة تجريبية", en: "Sample cup and coffee box" },
    palette: [
      { hex: "#6B3F2A", label: { ar: "طين", en: "Clay" } },
      { hex: "#D8B27E", label: { ar: "رمل", en: "Sand" } },
      { hex: "#F1E6D3", label: { ar: "كتان", en: "Linen" } },
    ],
    wall: "#dfb893", ink: "#4d2b1b",
  },
  {
    id: "mada", latin: "MADA", arabic: "مدى", brief: 1,
    note: { ar: "مساحة مفتوحة لما هو قادم", en: "Room for what comes next" },
    meaning: { ar: "المدى: الاتساع والمسافة التي يبلغها النظر.", en: "Arabic for reach: the distance the eye can travel." },
    story: { ar: "اتجاه لعلامة منزلية معاصرة: مساحات هادئة تترك للأشياء اليومية قيمة أطول.", en: "A direction for a contemporary homeware brand: calm spaces that give everyday objects lasting value." },
    personality: { ar: "رحب، متزن، معاصر", en: "Open, balanced, contemporary" },
    direction: { ar: "خط أفق ومساحات فارغة مقصودة", en: "A horizon line and deliberate empty space" },
    line: { ar: "مساحة للحياة", en: "Room to live" },
    application: { ar: "علبة تغليف وشمعة تجريبية", en: "Sample gift box and candle" },
    palette: [
      { hex: "#233B38", label: { ar: "أخضر عميق", en: "Deep green" } },
      { hex: "#D8B98A", label: { ar: "رمل دافئ", en: "Warm sand" } },
      { hex: "#F2EBDD", label: { ar: "عاجي", en: "Ivory" } },
    ],
    wall: "#dbc395", ink: "#1f3532",
  },
  {
    id: "nawa", latin: "NAWA", arabic: "نواة", brief: 1,
    note: { ar: "من أصل صغير يبدأ الكثير", en: "A small beginning with room to grow" },
    meaning: { ar: "النواة: البذرة وأصل الشيء.", en: "Arabic for a kernel: the seed something grows from." },
    story: { ar: "اتجاه لعلامة منزلية معاصرة تحتفي بالبداية البسيطة والتفاصيل التي تصنع إحساس المكان.", en: "A direction for a contemporary homeware brand that celebrates simple beginnings and the details that make a place feel like home." },
    personality: { ar: "حميم، بسيط، صادق", en: "Intimate, simple, honest" },
    direction: { ar: "شكل بذرة ونقطة مركزية", en: "A seed shape with a single centre point" },
    line: { ar: "ابدأ من الداخل", en: "Begin within" },
    application: { ar: "علبة تغليف وشمعة تجريبية", en: "Sample gift box and candle" },
    palette: [
      { hex: "#593C35", label: { ar: "طين", en: "Clay" } },
      { hex: "#C78C6B", label: { ar: "نحاس ناعم", en: "Soft copper" } },
      { hex: "#F5E9DC", label: { ar: "كريمي", en: "Cream" } },
    ],
    wall: "#e9bfa2", ink: "#4a2f29",
  },
  {
    id: "riwaq", latin: "RIWAQ", arabic: "رواق", brief: 1,
    note: { ar: "مكان يصل الداخل بالخارج", en: "A place between inside and outside" },
    meaning: { ar: "الرواق: ممر مسقوف على أعمدة وأقواس.", en: "Arabic for a covered arcade of columns and arches." },
    story: { ar: "اتجاه لعلامة منزلية معاصرة تستلهم الإيقاع المعماري والضوء والضيافة الهادئة.", en: "A direction for a contemporary homeware brand inspired by architectural rhythm, light and quiet hospitality." },
    personality: { ar: "رصين، معماري، مرحّب", en: "Composed, architectural, welcoming" },
    direction: { ar: "أقواس متكررة وإيقاع منتظم", en: "Repeating arches in a steady rhythm" },
    line: { ar: "للأماكن التي تجمعنا", en: "For spaces that bring us together" },
    application: { ar: "علبة تغليف وشمعة تجريبية", en: "Sample gift box and candle" },
    palette: [
      { hex: "#263248", label: { ar: "حبر", en: "Ink" } },
      { hex: "#B6A071", label: { ar: "ذهب مطفأ", en: "Muted gold" } },
      { hex: "#EAE5D9", label: { ar: "حجر", en: "Stone" } },
    ],
    wall: "#d6c9ab", ink: "#222d42",
  },
];
