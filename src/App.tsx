/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { DifferentialsSection } from './components/DifferentialsSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { ProceduresSection } from './components/ProceduresSection';
import { WhatsappCtaSection } from './components/WhatsappCtaSection';

export default function App() {
  return (
    <div className="min-h-screen bg-porcelain text-espresso">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:text-alabaster"
      >
        Ir para o conteúdo principal
      </a>

      <Header />

      <main id="conteudo-principal">
        <Hero />
        <AboutSection />
        <ProceduresSection />
        <GallerySection />
        <DifferentialsSection />
        <WhatsappCtaSection />
        <LocationSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
