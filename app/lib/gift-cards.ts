import { aiTeamGuide, type Gift } from "./gifts";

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
