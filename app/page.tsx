import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Specialization from "@/components/sections/Specialization";
import Projects from "@/components/sections/Projects";
import TechStack from "@/components/sections/TechStack";
import Timeline from "@/components/sections/Timeline";
import Certifications from "@/components/sections/Certifications";
import Manifesto from "@/components/sections/Manifesto";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
// import ScrollLine from "@/components/ui/ScrollLine";
import SlideshowViewport from "@/components/ui/SlideshowViewport";

export default function Home() {
  return (
    <>
      {/*
        Fixed UI elements (Nav, ScrollLine) MUST sit outside SlideshowViewport.
        SlideshowViewport uses a CSS transform on its inner slide strip, which
        would cause position:fixed children to position relative to the moving strip
        instead of the viewport window if placed inside.
      */}
      <Nav />
      {/* <ScrollLine /> -- Temporarily commented out until we return to its modifications */}
      <SlideshowViewport>
        <Hero />
        <About />
        <Specialization />
        <Projects />
        <TechStack />
        <Timeline />
        <Certifications />
        <Manifesto />
        <Contact />
        <Footer />
      </SlideshowViewport>
    </>
  );
}
