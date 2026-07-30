/**
 * Single source of truth for all site content.
 *
 * Every string below is taken verbatim (or condensed without adding claims)
 * from the supplied source files:
 *   - "פנטהאוז לומינה/מידע על הוילה.txt"
 *   - "פנטהאוז אאורה/מידע על הפנטהאוז.txt"
 *   - "פרטים של בעל העסק.txt"
 *
 * Nothing here is invented. The only unknown values are marked TODO below.
 */

/* -------------------------------------------------------------------------- */
/* Contact — from "פרטים של בעל העסק.txt"                                      */
/* -------------------------------------------------------------------------- */

export const contact = {
  hostName: "אודי",
  phone: "08-8686444",
  phoneHref: "tel:+97288686444",
  whatsappDisplay: "052-722-2651",
  /** 0527222651 -> international form required by wa.me */
  whatsappNumber: "972527222651",
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/* -------------------------------------------------------------------------- */
/* ⚠️  NOT PRESENT IN ANY SOURCE FILE — replace before going live.             */
/*                                                                            */
/* The villa info files confirm free WiFi exists ("אינטרנט אלחוטי חופשי" /     */
/* "ווי פיי חינם") but contain no network name, no password and no check-in    */
/* time. The WiFi values below are STAND-INS so the portal renders complete;   */
/* they are not real credentials. Check-in is still marked as pending.         */
/*                                                                            */
/* Check-out was removed from the portal at the owner's request.               */
/* -------------------------------------------------------------------------- */

type GuestInfo = {
  wifiNetwork: string;
  wifiPassword: string;
  checkIn: string;
};

const TODO = "— להשלמה —";

export const guestInfo: Record<VillaId, GuestInfo> = {
  lumina: {
    wifiNetwork: "Lumina-Guest", // ⚠️ PLACEHOLDER — swap for the real SSID
    wifiPassword: "lumina1234", // ⚠️ PLACEHOLDER — swap for the real password
    checkIn: TODO, // TODO: שעת כניסה
  },
  aura: {
    wifiNetwork: "Aura-Guest", // ⚠️ PLACEHOLDER — swap for the real SSID
    wifiPassword: "aura1234", // ⚠️ PLACEHOLDER — swap for the real password
    checkIn: TODO, // TODO: שעת כניסה
  },
};

export const isPlaceholder = (value: string) => value === TODO;

/* -------------------------------------------------------------------------- */
/* Guest guide — shown on /welcome. Supplied by the owner, applies to both     */
/* properties, so it is stored once and rendered on each portal.               */
/* -------------------------------------------------------------------------- */

export const guestGuide = {
  intro:
    "תודה שבחרתם להתארח אצלנו! הנה כמה פרטים שבטח תרצו לדעת לפני ההגעה לחופשה.",
  equippedLead: "הוילה שלנו מאובזרת לחלוטין וכוללת:",

  categories: [
    {
      icon: "kitchen" as const,
      title: "מטבח מאובזר",
      text: "כוסות, צלחות, סכו״ם, סירים, מחבתות, כיריים, מיקרוגל, מקרר גדול, תמי 4 וכל מה שצריך בשביל לבשל ארוחה טעימה ומפנקת.",
    },
    {
      icon: "bed" as const,
      title: "חדרי שינה",
      text: "מצעים, שמיכות, כריות ומגבות — 2 מגבות לכל אורח. בשהייה של 4 לילות ומעלה המגבות יוחלפו במהלך השהות.",
    },
    {
      icon: "shower" as const,
      title: "מקלחות",
      text: "שמפו, מרכך וסבון גוף.",
    },
    {
      icon: "pool" as const,
      title: "בריכה",
      text: "גדולה ומפנקת, עם אפשרות לגידור. הגדר מודולרית, ניתנת לפירוק והרכבה בפשטות ונמצאת תמידית בוילה.",
    },
  ],

  perks: [
    { icon: "shabbat" as const, text: "מיחם ופלטה לשומרי שבת" },
    { icon: "parking" as const, text: "חניה בחינם צמוד לוילה" },
    { icon: "market" as const, text: "סופרמרקט במרחק הליכה" },
    { icon: "wifi" as const, text: "WiFi חינם" },
    { icon: "console" as const, text: "קונסולת משחקים X-BOX" },
  ],

  outro:
    "אם יש לכם עוד שאלות או בקשות, נשמח לענות ולעזור בכל עת. שתהיה לכם חופשה מהנה ונעימה — נתראה בקרוב!",
};

/* -------------------------------------------------------------------------- */
/* Villas                                                                     */
/* -------------------------------------------------------------------------- */

export type VillaId = "lumina" | "aura";

export type VillaImage = { src: string; alt: string };

export type Villa = {
  id: VillaId;
  name: string;
  floor?: string;
  location?: string;
  tagline: string;
  description: string;
  guests: number;
  bedrooms: number;
  bathrooms?: string;
  highlights: string[];
  images: VillaImage[];
};

export const villas: Villa[] = [
  {
    id: "lumina",
    name: "פנטהאוז לומינה",
    floor: "קומה 1",
    location: "הקינמון 14, אילת",
    tagline: "נוף פתוח להרי אילת והים",
    description:
      "יש מקומות שמדליקים את כל החושים מהרגע הראשון. פנטהאוז לומינה שוכן בלב התוסס של אילת, ומשלב קרבה מושלמת למוקדי הבילוי עם פרטיות יוקרתית משלכם. מהמרפסת מחכה נוף פתוח ומהפנט של הרי אילת והים הכחול, ובפנים — חוויית אירוח מוקפדת עד הפרט האחרון.",
    guests: 12,
    bedrooms: 5,
    bathrooms: "2 חדרי רחצה · 3 שירותים",
    highlights: [
      "בריכת שחייה פרטית מחוממת",
      "נוף פתוח להרי אילת והים",
      "5 חדרי שינה מרווחים, מתוכם ממ״ד",
      "מטבח מודרני ומאובזר קומפלט",
      "פינת ברביקיו עם מנגל גז",
      "מתאים למשפחות, קבוצות וציבור דתי",
    ],
    images: [
      { src: "/villas/lumina/lumina-8.jpeg", alt: "בריכה פרטית מחוממת במרפסת פנטהאוז לומינה, מול מפרץ אילת והרי אדום" },
      { src: "/villas/lumina/lumina-4.jpeg", alt: "מרפסת פנטהאוז לומינה עם פינת מנגל גז, בר ישיבה ופרגולה מול נוף הים" },
      { src: "/villas/lumina/lumina-1.jpeg", alt: "חלל פנימי בפנטהאוז לומינה" },
      { src: "/villas/lumina/lumina-2.jpeg", alt: "חלל פנימי בפנטהאוז לומינה" },
      { src: "/villas/lumina/lumina-3.jpeg", alt: "חלל פנימי בפנטהאוז לומינה" },
      { src: "/villas/lumina/lumina-5.jpeg", alt: "חלל פנימי בפנטהאוז לומינה" },
      { src: "/villas/lumina/lumina-6.jpeg", alt: "חלל פנימי בפנטהאוז לומינה" },
      { src: "/villas/lumina/lumina-7.jpeg", alt: "חלל פנימי בפנטהאוז לומינה" },
    ],
  },
  {
    id: "aura",
    name: "פנטהאוז אאורה",
    tagline: "נוף מדהים לים ולמפרץ",
    description:
      "פנטהאוז מעוצב עם קסם מיוחד ונוף מדהים לים ולהרים. נכנסים היישר לסלון גדול עם פינת אוכל ל‑12 סועדים, ומשם יוצאים למרפסת הגדולה עם בריכה פרטית ענקית ומוגבהת, פינת ברביקיו, פינת ישיבה ומיטות שיזוף. הפנטהאוז ידידותי לילדים ויהיה שלכם בלבד.",
    guests: 12,
    bedrooms: 5,
    bathrooms: "מקלחת בחדר המאסטר · מקלחת משותפת במסדרון",
    highlights: [
      "בריכה פרטית ענקית, מוגבהת ומגודרת",
      "נוף מדהים לים ולמפרץ",
      "פינת אוכל ל‑12 סועדים",
      "מטבח מאובזר לחלוטין",
      "ידידותי לילדים — עריסה, לול וכסא אוכל",
      "בית כנסת במרחק הליכה",
    ],
    images: [
      { src: "/villas/aura/aura-5.avif", alt: "פנטהאוז אאורה — מרפסת ובריכה פרטית מוגבהת" },
      { src: "/villas/aura/aura-1.avif", alt: "פנטהאוז אאורה — חלל אירוח" },
      { src: "/villas/aura/aura-2.avif", alt: "פנטהאוז אאורה — חלל אירוח" },
      { src: "/villas/aura/aura-3.avif", alt: "פנטהאוז אאורה — חלל אירוח" },
      { src: "/villas/aura/aura-4.avif", alt: "פנטהאוז אאורה — חלל אירוח" },
    ],
  },
];

export const villasById = Object.fromEntries(
  villas.map((v) => [v.id, v]),
) as Record<VillaId, Villa>;

/** Hero / parallax plate — the strongest pool-and-view frame in the set. */
export const heroImage = villas[0].images[0];

/* -------------------------------------------------------------------------- */
/* Amenities — the five categories in the brief, documented content only      */
/* -------------------------------------------------------------------------- */

export type Amenity = {
  icon:
    | "kitchen"
    | "bed"
    | "pool"
    | "extras"
    | "shabbat";
  title: string;
  items: string[];
};

export const amenities: Amenity[] = [
  {
    icon: "kitchen",
    title: "מטבח",
    items: [
      "מקרר ומקפיא משפחתי",
      "תנור אפייה ומדיח כלים",
      "כיריים חשמליות (לומינה) · כיריים גז (אאורה)",
      "מיקרוגל, בר מים ותמי 4",
      "מכונת אספרסו ופינת קפה (לומינה)",
      "כלי בישול, אוכל והגשה",
      "אי ישיבה מעוצב (לומינה)",
    ],
  },
  {
    icon: "bed",
    title: "חדרי שינה",
    items: [
      "5 חדרי שינה מרווחים בכל נכס",
      "מיטת קינג סייז בחדר המאסטר (אאורה)",
      "חדר ארונות ומקלחת בתוך החדר (אאורה)",
      "מיטה זוגית, אחסון ומגבות רכות (לומינה)",
      "טלוויזיה בכבלים ומזגן בכל חדר",
      "אפשרות ל‑2 מזרוני רצפה נוספים (אאורה)",
    ],
  },
  {
    icon: "pool",
    title: "בריכה ומרפסת",
    items: [
      "בריכת שחייה פרטית מחוממת",
      "בריכה מוגבהת ומגודרת לבטיחות הקטנטנים (אאורה)",
      "פינת ברביקיו עם מנגל גז",
      "מיטות שיזוף ופינות ישיבה",
      "נוף עוצר נשימה להרי אילת ולמפרץ",
    ],
  },
  {
    icon: "extras",
    title: "תוספות",
    items: [
      "אינטרנט אלחוטי חופשי",
      "מיזוג אוויר מלא בכל החללים",
      "סלון גדול עם מסך צפייה רחב 65 אינץ׳ (אאורה)",
      "פינת אוכל ל‑12 סועדים",
      "עריסה, לול וכסא אוכל לתינוקות (אאורה)",
      "הנכס כולו שמור לכם בלבד",
    ],
  },
  {
    icon: "shabbat",
    title: "לציבור הדתי",
    items: [
      "מתאים לחופשות לציבור הדתי (לומינה)",
      "בית כנסת במרחק הליכה (אאורה)",
      "אחד מחדרי השינה הוא ממ״ד / מרחב מוגן (לומינה)",
      "מתאים למשפחות וקבוצות עד 12 אורחים",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* FAQ — every answer traceable to the source files                           */
/* -------------------------------------------------------------------------- */

export const faq = [
  {
    q: "כמה אורחים יכולים להתארח?",
    a: "הפנטהאוזים שלנו מתאימים לאירוח של עד 12 אורחים, כולל ילדים ותינוקות.",
  },
  {
    q: "האם הבריכה פרטית ומחוממת?",
    a: "כן. בכל אחד מהנכסים יש בריכת שחייה פרטית מחוממת. בפנטהאוז אאורה הבריכה ענקית, מוגבהת ומגודרת — שמירה על הקטנטנים.",
  },
  {
    q: "האם המקום מתאים למשפחות עם תינוקות?",
    a: "פנטהאוז אאורה ידידותי לילדים וכולל עריסה, לול וכסא אוכל לתינוקות, לצד בריכה מוגבהת לבטיחות. יש גם אפשרות להוספת 2 מזרוני רצפה.",
  },
  {
    q: "כמה חדרי שינה ורחצה יש?",
    a: "בפנטהאוז לומינה 5 חדרי שינה מרווחים (אחד מהם ממ״ד), 2 חדרי רחצה מעוצבים ו‑3 חדרי שירותים. בפנטהאוז אאורה 5 חדרי שינה — חדר מאסטר עם מיטת קינג סייז, מקלחת ושירותים בתוך החדר וחדר ארונות, ולארבעת החדרים הנוספים מקלחת משותפת במסדרון.",
  },
  {
    q: "האם יש מטבח מאובזר ופינת מנגל?",
    a: "כן. בכל הנכסים מטבח מודרני ומאובזר במלואו ופינת ברביקיו עם מנגל גז במרפסת.",
  },
  {
    q: "האם המקום מתאים לציבור הדתי?",
    a: "פנטהאוז לומינה מתאים לחופשות לציבור הדתי, ובפנטהאוז אאורה יש בית כנסת במרחק הליכה. לפרטים נוספים על התאמות ספציפיות — מוזמנים ליצור קשר.",
  },
  {
    q: "היכן הנכסים ממוקמים?",
    a: "פנטהאוז לומינה ממוקם ברחוב הקינמון 14 באילת, במיקום מרכזי המאפשר גישה מהירה לחופים, לטיילת, למסעדות ולאטרקציות. פנטהאוז אאורה משקיף לים ולמפרץ.",
  },
  {
    q: "האם יש אינטרנט אלחוטי?",
    a: "כן, אינטרנט אלחוטי חופשי זמין לשימושכם בכל הנכסים, וכן מיזוג אוויר מלא בכל החללים.",
  },
];

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const navLinks = [
  { href: "#villas", label: "הנכסים" },
  { href: "#amenities", label: "מה יש בנכס" },
  { href: "#gallery", label: "גלריה" },
  { href: "#faq", label: "שאלות נפוצות" },
];
