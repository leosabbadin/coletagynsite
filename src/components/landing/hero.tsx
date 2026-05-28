import React from 'react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { Star } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";
  const HERO_IMAGE = "https://raw.githubusercontent.com/leosabbadin/coletagynimagens/5fe401de749fc240e106c301f523950a3debb043/Gemini_Generated_Image_t61cmht61cmht61c.png";

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden bg-slate-950">
      {/* Background Image with optimized loading */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={HERO_IMAGE}
          alt="Obra limpa com Coleta GYN"
          fill
          priority
          className="object-cover opacity-60"
        />
        {/* Gradient Overlay Premium */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/95 via-blue-900/85 to-orange-500/30 z-10" />
      </div>
      
      <div className="container mx-auto px-4 relative z-20">
        <div className="flex flex-col items-center text-center">
          {/* Badge de Atendimento */}
          <div className="mb-8 inline-flex items-center rounded-full bg-white/10 backdrop-blur-md px-6 py-2 text-sm font-bold text-white border border-white/20 animate-bounce-subtle">
            🚀 Atendimento em Goiânia e Aparecida
          </div>
          
          {/* Headline de Alto Impacto */}
          <h1 className="mb-8 text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl max-w-5xl leading-[1.1]">
            Sua obra em Goiânia livre de entulhos <br className="hidden sm:block" />
            <span className="text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.6)]">
              sem dor de cabeça.
            </span>
          </h1>
          
          {/* Subheadline Persuasiva */}
          <p className="mb-12 text-lg text-slate-200 sm:text-xl max-w-2xl font-medium leading-relaxed">
            Pequenas reformas, zero estresse com a sujeira. Entregamos e buscamos tambores práticos na sua casa, obra ou apartamento. Agendou, chegou!
          </p>
          
          {/* Botão de Ação Gigante (CTA) */}
          <div className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto items-center">
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
              <Button 
                size="lg" 
                className="pill-button w-full h-20 px-12 text-xl sm:text-2xl font-black bg-[#f97316] hover:bg-[#ea580c] text-white shadow-[0_0_30px_rgba(249,115,22,0.5)] border-none animate-pulse transition-all"
              >
                <WhatsAppIcon className="mr-3 h-8 w-8" />
                🟠 AGENDAR COLETA PELO WHATSAPP
              </Button>
            </a>
          </div>

          {/* Prova Social Premium */}
          <div className="mt-16 flex flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-2">
              <div className="flex gap-0.5 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-sm font-bold text-white tracking-wide uppercase">
                Nota 5.0 baseada em coletas este mês
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-12 w-12 rounded-full border-2 border-blue-900 bg-slate-800 overflow-hidden shadow-xl relative">
                     <Image 
                      src={`https://picsum.photos/seed/${i + 50}/48/48`} 
                      alt="Cliente satisfeito" 
                      fill
                      className="object-cover"
                     />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-slate-300">
                Mais de <span className="text-white font-bold">500 clientes atendidos</span> em Goiânia
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Onda Orgânica Inferior (Suaviza a transição para a próxima seção) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180 z-20">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[80px] fill-white opacity-100">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
