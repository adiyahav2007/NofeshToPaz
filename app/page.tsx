import Amenities from "@/components/Amenities";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ParallaxBackground from "@/components/ParallaxBackground";
import Properties from "@/components/Properties";
import WhatsappFab from "@/components/WhatsappFab";

export default function Home() {
  return (
    <>
      <ParallaxBackground />
      <Header />
      <main className="flex-1">
        <Hero />
        <Properties />
        <Amenities />
        <Gallery />
        <Faq />
      </main>
      <Footer />
      <WhatsappFab />
    </>
  );
}
