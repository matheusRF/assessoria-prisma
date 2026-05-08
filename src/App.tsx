import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Differentials } from "./components/Differentials";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { PracticeAreas } from "./components/PracticeAreas";
import { Process } from "./components/Process";
import { ScrollProgress } from "./components/ScrollProgress";
import { Testimonials } from "./components/Testimonials";
import { WhatsAppFloat } from "./components/WhatsAppFloat";

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-prisma-copper focus:px-4 focus:py-2 focus:text-sm focus:text-prisma-paper"
      >
        Pular para o conteúdo
      </a>

      <ScrollProgress />
      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <PracticeAreas />
        <Differentials />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
