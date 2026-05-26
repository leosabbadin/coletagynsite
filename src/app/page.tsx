import React from 'react';
import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { Steps } from '@/components/landing/steps';
import { Footer } from '@/components/landing/footer';
import { StickyCTA } from '@/components/landing/sticky-cta';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

export default function Home() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";

  return (
    <div className="min-h-screen selection:bg-primary/20 bg-background overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <Steps />
        
        {/* Organic Final CTA Section */}
        <section className="relative py-24 bg-white overflow-hidden">
          <div className="blob animate-float-slow w-96 h-96 bg-accent/20 -bottom-20 -left-20" />
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Limpe sua obra ainda hoje!
            </h2>
            <p className="mb-10 text-lg text-muted-foreground max-w-xl mx-auto font-medium">
              Sua obra em Goiânia e Aparecida livre de entulhos sem dor de cabeça. Atendimento rápido pelo WhatsApp.
            </p>
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex"
            >
              <button className="pill-button h-16 px-12 text-xl font-extrabold bg-accent text-white shadow-2xl hover:bg-accent/90 flex items-center gap-3">
                <WhatsAppIcon className="h-6 w-6" />
                🟠 CHAMAR NO WHATSAPP AGORA
              </button>
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
}
