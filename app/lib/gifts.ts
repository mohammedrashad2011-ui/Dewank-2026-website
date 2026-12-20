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

export const gifts: Gift[] = [aiTeamGuide];
