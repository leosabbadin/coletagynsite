import React from 'react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import Image from 'next/image';

export function Hero() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background Blobs */}
      <div className="blob animate-float-slow w-96 h-96 bg-primary -top-20 -left-20" />
      <div className="blob animate-float w-[500px] h-[500px] bg-accent -bottom-20 -right-20 opacity-20" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-6 py-2 text-sm font-bold text-primary border border-primary/20 animate-bounce-subtle">
            🚀 Atendimento em Goiânia e Aparecida
          </div>
          
          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-7xl max-w-4xl leading-[1.1]">
            Sua obra em Goiânia e Aparecida livre de entulhos <span className="text-primary block sm:inline">sem dor de cabeça.</span>
          </h1>
          
          <p className="mb-10 text-lg text-muted-foreground sm:text-xl max-w-2xl font-medium">
            Pequenas reformas, zero estresse com a sujeira. Entregamos e buscamos tambores práticos na sua casa, obra ou apartamento. Agendou, chegou!
          </p>
          
          <div className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button size="lg" className="pill-button w-full h-16 px-10 text-xl font-extrabold bg-accent hover:bg-accent/90 text-white shadow-[0_10px_30px_-10px_rgba(247,137,23,0.5)]">
                <WhatsAppIcon className="mr-3 h-6 w-6" />
                🟠 AGENDAR COLETA PELO WHATSAPP
              </Button>
            </a>
          </div>

          <div className="mt-16 flex flex-col items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-muted overflow-hidden shadow-sm relative">
                   <Image 
                    src={`https://picsum.photos/seed/${i + 10}/40/40`} 
                    alt="Cliente satisfeito" 
                    fill
                    className="object-cover"
                   />
                </div>
              ))}
            </div>
            <p className="text-sm font-bold text-primary/80 tracking-wide uppercase">
              Mais de 500 coletas realizadas este mês!
            </p>
          </div>
        </div>
      </div>

      {/* Organic Wave Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[100px] fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
