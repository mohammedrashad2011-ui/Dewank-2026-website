// Free resources shown on /gifts. Every page and card reads its links from here, so a file moves in one edit.
export type Gift = {
  id: string;
  path: string;
  title: string;
  summary: string;
  meta: string;
  cover: { src: string; width: number; height: number; alt: string };
  /** File served by this site. This is what the download button opens. */
  file: string;
  /** Same file on Google Drive, for in-app browsers that cannot open a PDF. */
  mirror: string;
};

export const aiTeamGuide: Gift = {
  id: "ai-team-guide",
  path: "/gifts/ai-team-guide",
  title: "دليلك لبناء فريق عمل بالذكاء الاصطناعي",
  summary: "الأدوات، وروابطها الرسمية، وخريطة البداية لمتجر أو عيادة أو مشروع صغير.",
  meta: "ملف PDF عربي من 19 صفحة",
  cover: { src: "/gifts/ai-team-guide/cover.webp", width: 579, height: 820, alt: "غلاف دليلك لبناء فريق عمل بالذكاء الاصطناعي من ديوانك" },
  file: "/gifts/ai-team-guide/dewank-ai-team-guide.pdf",
  mirror: "https://drive.google.com/file/d/12sBtfsNssAXyFFg6Q9GV8GT1-MqmubPm/view",
};

/** A card on /gifts: a guide to download, or a tool that works on its own page. */
export type GiftCard = Pick<Gift, "id" | "path" | "title" | "summary" | "meta" | "cover"> & { open: string };

const claudeMdTool: GiftCard = {
  id: "claude-md-generator",
  path: "/tools/claude-md-generator",
  title: "ملف CLAUDE.md جاهز لمشروعك",
  summary: "أجب عن أسئلة بسيطة، وخذ ملفًا يعرّف Claude بمشروعك وأسلوبك وما يراجعه معك أولًا.",
  meta: "أداة تعمل في المتصفح، بالعربي والإنجليزي",
  cover: { src: "/gifts/claude-md/cover.webp", width: 579, height: 820, alt: "مثال لملف CLAUDE.md عربي لمتجر قهوة" },
  open: "افتح الأداة",
};

export const giftCards: GiftCard[] = [claudeMdTool, { ...aiTeamGuide, open: "افتح الدليل" }];
