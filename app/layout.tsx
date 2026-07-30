import type { Metadata, Viewport } from "next";
import { Assistant } from "next/font/google";
import "./globals.css";

const assistant = Assistant({
  variable: "--font-assistant",
  subsets: ["hebrew", "latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nofesh to Paz | חופשה יוקרתית באילת",
  description:
    "רשת וילות ופנטהאוזים מוקפדים באילת מבית Nofesh to Paz. בריכה פרטית מחוממת, נוף לים ולהרי אילת, ואירוח עד 12 אורחים.",
  openGraph: {
    title: "Nofesh to Paz | חופשה יוקרתית באילת",
    description:
      "רשת וילות ופנטהאוזים מוקפדים באילת. בריכה פרטית מחוממת ונוף לים ולהרי אילת.",
    locale: "he_IL",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fdf8f3",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${assistant.variable} h-full`}>
      <head>
        {/* Scroll-reveal variants render at opacity:0 before hydration. If JS
            never runs the page would read as blank, so reveal everything. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
