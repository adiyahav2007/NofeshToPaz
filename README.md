# Nofesh to Paz — אתר וילות יוקרה באילת

אתר תדמית (One-Pager) לרשת וילות ופנטהאוזים באילת, כולל פורטל אורחים נסתר.
עברית מלאה עם פריסת RTL.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion 12 |
| Icons | lucide-react |
| Font | Assistant (Google Fonts, תת‑קבוצת `hebrew`) |

## הרצה מקומית

```bash
npm install
npm run dev
```

האתר יעלה על http://localhost:3000

## מבנה

```
app/
  layout.tsx          # dir="rtl", lang="he", טעינת הפונט
  page.tsx            # עמוד הבית
  welcome/page.tsx    # פורטל אורחים (noindex)
  globals.css         # טוקנים של המותג + מחלקות עיצוב
components/           # Header, Hero, Properties, Amenities, Gallery, Faq, Footer…
lib/data.ts           # כל התוכן של האתר — מקור אמת יחיד
public/villas/        # תמונות הנכסים
```

## עריכת תוכן

כמעט כל הטקסטים, הנכסים, השאלות הנפוצות ופרטי הקשר יושבים בקובץ אחד:
**`lib/data.ts`**. אין צורך לגעת בקומפוננטות כדי לעדכן תוכן.

## פורטל האורחים

| נכס | כתובת |
|---|---|
| לומינה (ברירת מחדל) | `/welcome` |
| אאורה | `/welcome?villa=aura` |

הפורטל אינו מקושר משום מקום באתר ומוגדר `noindex, nofollow`.
**שימו לב:** הוא אינו מוגן בסיסמה — כל מי שיש לו הקישור יכול לצפות בו.

## ⚠️ ערכים להשלמה

בקובץ `lib/data.ts`, תחת `guestInfo`:

- **פרטי ה‑WiFi הם ערכי דמה** (`Lumina-Guest` / `lumina1234` וכו') ויש להחליפם.
- **שעת כניסה** עדיין מסומנת `— להשלמה —`.

> אין לשמור סיסמאות WiFi אמיתיות בריפו ציבורי. מומלץ להעביר אותן
> למשתני סביבה (`.env.local`, שכבר נמצא ב‑`.gitignore`) לפני העלייה לאוויר.

## נגישות

- ניגודיות: טקסט גוף 14.34:1, טקסט משני 5.50:1, כפתורי CTA 7.45:1
- צבע הדגש לטקסט הוא `#ad4a70` (4.99:1) ולא `#e4a4bd`, שנכשל בתקן AA
- כל אזורי הלחיצה עומדים במינימום של WCAG 2.5.8
- `prefers-reduced-motion` נתמך בכל האנימציות
