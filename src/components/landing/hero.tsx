import React from 'react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { Star } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden bg-slate-950">
      {/* Background Decorativo com Jogo de Cores */}
      <div className="absolute inset-0 z-0">
        {/* Base Escura */}
        <div className="absolute inset-0 bg-slate-950" />
        
        {/* Blobs Orgânicos para profundidade */}
        <div className="blob animate-float-slow w-[500px] h-[500px] bg-blue-600/20 top-[-10%] left-[-10%] blur-[120px]" />
        <div className="blob animate-float w-[400px] h-[400px] bg-orange-500/10 bottom-[10%] right-[-5%] blur-[100px]" />
        
        {/* Overlay Gradiente Premium solicitado */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-800/80 to-orange-500/30 z-10" />
        
        {/* Grid Sutil para textura */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay z-0" />
      </div>
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="flex flex-col items-center text-center">
          {/* Badge de Atendimento */}
          <div className="mb-8 inline-flex items-center rounded-full bg-white/10 backdrop-blur-md px-6 py-2 text-sm font-bold text-white border border-white/20 animate-bounce-subtle">
            🚀 Atendimento em Goiânia e Aparecida
          </div>
          
          {/* Headline de Alto Impacto - Texto Branco */}
          <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl max-w-5xl leading-[1.1]">
            Sua obra em Goiânia e Aparecida livre de entulhos <br className="hidden sm:block" />
            <span className="text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.6)]">
              sem dor de cabeça.
            </span>
          </h1>
          
          {/* Subheadline Persuasiva - Texto Branco */}
          <p className="mb-12 text-base text-slate-100 sm:text-xl max-w-2xl font-medium leading-relaxed px-4">
            Pequenas reformas, zero estresse com a sujeira. Entregamos e buscamos tambores práticos na sua casa, obra ou apartamento. Agendou, chegou!
          </p>
          
          {/* Botão de Ação Gigante (CTA) - Ajustado para Mobile */}
          <div className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto items-center px-4">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button 
                size="lg" 
                className="pill-button w-full h-auto min-h-16 sm:h-20 py-4 px-6 sm:px-12 text-base sm:text-2xl font-black bg-orange-500 hover:bg-orange-600 text-white shadow-[0_0_30px_rgba(249,115,22,0.5)] border-none animate-pulse transition-all duration-300"
              >
                <WhatsAppIcon className="mr-2 sm:mr-3 h-6 w-6 sm:h-8 sm:w-8 shrink-0" />
                <span className="whitespace-normal sm:whitespace-nowrap">🟠 AGENDAR COLETA PELO WHATSAPP</span>
              </Button>
            </a>
          </div>

          {/* Prova Social */}
          <div className="mt-16 flex flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <div className="flex gap-0.5 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase">
                Nota 5.0 baseada em coletas este mês
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-blue-900 bg-slate-800 overflow-hidden shadow-xl relative">
                     <Image 
                      src={`https://picsum.photos/seed/${i + 70}/48/48`} 
                      alt="Cliente satisfeito" 
                      fill
                      className="object-cover"
                     />
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-200">
                Mais de <span className="text-white font-bold">500 clientes atendidos</span> em Goiânia e Aparecida
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Onda Orgânica Inferior para transição suave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180 z-20">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[40px] sm:h-[80px] fill-background opacity-100">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
