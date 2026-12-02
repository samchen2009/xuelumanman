import { createRoot } from "react-dom/client";

import { DownloadSection } from "@/components/site/DownloadSection";
import { Faq } from "@/components/site/Faq";
import { Features } from "@/components/site/Features";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Privacy } from "@/components/site/Privacy";
import { Steps } from "@/components/site/Steps";
import { Values } from "@/components/site/Values";

import "./styles.css";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        跳到主要内容
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Values />
        <Features />
        <Steps />
        <Privacy />
        <Faq />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
