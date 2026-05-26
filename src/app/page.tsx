import React from 'react';
import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Steps } from '@/components/landing/steps';
import { Footer } from '@/components/landing/footer';
import { StickyCTA } from '@/components/landing/sticky-cta';

export default function Home() {
  return (
    <div className="min-h-screen selection:bg-primary/20">
      <Header />
      <main>
        <Hero />
        <Features />
        <Steps />
        {/* Additional CTA before footer */}
        <section className="bg-background py-16 text-center">
          <div className="container mx-auto px-4">
            <h2 className="mb-8 text-3xl font-bold text-foreground">
              Limpe sua obra ainda hoje!
            </h2>
            <a 
              href="https://wa.me/5562992723700" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-full bg-accent px-8 text-lg font-bold text-white shadow-lg hover:bg-accent/90 transition-all"
            >
              CHAMAR NO WHATSAPP AGORA
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
