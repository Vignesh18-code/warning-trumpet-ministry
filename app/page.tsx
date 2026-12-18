import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Ministries from "@/components/sections/Ministries";
import VerseMarquee from "@/components/sections/VerseMarquee";
import Events from "@/components/sections/Events";
import Gallery from "@/components/sections/Gallery";
import Branches from "@/components/sections/Branches";
import Offering from "@/components/sections/Offering";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import FloatingActions from "@/components/sections/FloatingActions";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Ministries />
        <VerseMarquee />
        <Events />
        <Gallery />
        <Branches />
        <Offering />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
