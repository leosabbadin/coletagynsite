import React from 'react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

export function Hero() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";

  return (
    <section className="relative overflow-hidden bg-background py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            🚀 Atendimento em Goiânia e Região
          </div>
          
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl max-w-4xl">
            Sua obra em Goiânia livre de entulhos <span className="text-primary">sem dor de cabeça.</span>
          </h1>
          
          <p className="mb-10 text-lg text-muted-foreground sm:text-xl max-w-2xl">
            Aluguel de tambores práticos para pequenos entulhos. Entregamos e buscamos na sua obra com agilidade e o melhor preço.
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="animate-pulse-cta">
              <Button size="lg" className="h-16 rounded-full px-10 text-xl font-bold bg-accent hover:bg-accent/90 shadow-xl transition-all">
                <WhatsAppIcon className="mr-3 h-6 w-6" />
                AGENDAR COLETA PELO WHATSAPP
              </Button>
            </a>
          </div>
          
          <div className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-8 w-8 rounded-full border-2 border-background bg-muted overflow-hidden">
                   <img src={`https://picsum.photos/seed/${i}/32/32`} alt="User" />
                </div>
              ))}
            </div>
            <p>Mais de 500 coletas realizadas este mês!</p>
          </div>
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -z-10 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
    </section>
  );
}
