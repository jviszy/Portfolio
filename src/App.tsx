import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Work from "@/sections/Work";
import Stack from "@/sections/Stack";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="grain-overlay" aria-hidden />

      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to work
      </a>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Work />
        <Stack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
