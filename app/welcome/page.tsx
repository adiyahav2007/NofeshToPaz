import type { Metadata } from "next";
import WelcomePortal from "@/components/WelcomePortal";
import type { VillaId } from "@/lib/data";

export const metadata: Metadata = {
  title: "ברוכים הבאים | Nofesh to Paz",
  description: "פורטל אורחים — כל הפרטים לשהות שלכם.",
  // Hidden portal: reachable by link only, kept out of search results.
  robots: { index: false, follow: false },
};

export default async function WelcomePage({
  searchParams,
}: {
  searchParams: Promise<{ villa?: string }>;
}) {
  const { villa } = await searchParams;
  const villaId: VillaId = villa === "aura" ? "aura" : "lumina";

  return <WelcomePortal villaId={villaId} />;
}
