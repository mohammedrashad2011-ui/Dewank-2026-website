// Copy and palettes for the live name preview on the visual identity offer (Arabic and English). The sample names are
// fictional. The page says that this is a preview in ready-made typefaces, never the client's logo. No price is written here.

export type Locale = "ar" | "en";
export type SectorKey = "cafe" | "clinic" | "shop";
export type MoodKey = "calm" | "bold" | "classic";

export const sectorOrder: readonly SectorKey[] = ["cafe", "clinic", "shop"];
export const moodOrder: readonly MoodKey[] = ["calm", "bold", "classic"];

/** The four colours of each sample identity, taken from its photos: main, second, light, dark. */
export const palettes: Readonly<Record<SectorKey, readonly [string, string, string, string]>> = {
  cafe: ["#1F4230", "#C99A5F", "#F4E6CC", "#2A1C12"],
  clinic: ["#3B5674", "#B9CADB", "#F3F6F9", "#1D3048"],
  shop: ["#741B2B", "#E8C38A", "#F3C9C9", "#2C070D"],
};

type StudioCopy = {
  name: string;
  placeholder: string;
  sectors: string;
  moods: string;
  sector: Readonly<Record<SectorKey, { tab: string; sample: string; line: string }>>;
  mood: Readonly<Record<MoodKey, string>>;
  sheet: { logo: string; icon: string; colours: string; type: string; letters: string };
  seen: (sector: string, mood: string) => string;
  described: (name: string, sector: string, mood: string) => string;
  note: string;
  cta: string;
  ctaNamed: (name: string) => string;
};

export const studioCopy: Readonly<Record<Locale, StudioCopy>> = {
  ar: {
    name: "اسم مشروعك",
    placeholder: "اكتبه هنا",
    sectors: "نوع النشاط",
    moods: "طابع العلامة",
    sector: {
      cafe: { tab: "كافيه", sample: "بُن وهيل", line: "قهوة مختصة" },
      clinic: { tab: "عيادة", sample: "عيادة ندى", line: "أسنان وجلدية" },
      shop: { tab: "أزياء", sample: "ظِلال", line: "أزياء نسائية" },
    },
    mood: { calm: "هادئ", bold: "جريء", classic: "كلاسيكي" },
    sheet: { logo: "شعار أساسي", icon: "نسخة مبسطة", colours: "لوحة ألوان", type: "خطوط", letters: "أبجد هوز" },
    seen: (sector, mood) => `${sector} بطابع ${mood}`,
    described: (name, sector, mood) => `معاينة اسم ${name} بطابع ${mood} على لافتة وكيس وبطاقة، نوع النشاط: ${sector}.`,
    note: "هذه معاينة لاسمك بخطوط جاهزة. شعارك نرسمه لك بعد فهم نشاطك وجمهورك، ونتفق معك على التطبيقات الثلاثة في الباقة.",
    cta: "ابدأ تصميم هويتك",
    ctaNamed: (name) => `ابدأ هوية ${name}`,
  },
  en: {
    name: "Your business name",
    placeholder: "Type it here",
    sectors: "Business type",
    moods: "Brand character",
    sector: {
      cafe: { tab: "Café", sample: "Slow Cardamom", line: "Specialty coffee" },
      clinic: { tab: "Clinic", sample: "Lilac Clinic", line: "Dental and skin" },
      shop: { tab: "Fashion", sample: "Shades", line: "Womenswear" },
    },
    mood: { calm: "Calm", bold: "Bold", classic: "Classic" },
    sheet: { logo: "Primary logo", icon: "Simplified logo", colours: "Colour palette", type: "Typefaces", letters: "Aa Bb Cc" },
    seen: (sector, mood) => `${mood.toLowerCase()} ${sector.toLowerCase()}`,
    described: (name, sector, mood) => `Preview of the name ${name} in a ${mood.toLowerCase()} character on a shopfront, a bag and a card. Business type: ${sector}.`,
    note: "This previews your name in ready-made typefaces. We draw your logo after we understand your business and audience, and we agree the package's three applications with you.",
    cta: "Start your brand identity",
    ctaNamed: (name) => `Start the ${name} identity`,
  },
};
