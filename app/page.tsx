import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { WhyOrbyte } from "./components/WhyOrbyte";
import { Process } from "./components/Process";
import { Portfolio } from "./components/Portfolio";
import { Reliability } from "./components/Reliability";
import { CTA } from "./components/CTA";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Services />
        <WhyOrbyte />
        <Process />
        <Portfolio />
        <Reliability />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
