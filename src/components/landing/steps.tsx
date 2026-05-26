
import React from 'react';
import { MessageSquare, Container, Trash2 } from 'lucide-react';

export function Steps() {
  return (
    <section className="relative py-24 bg-primary overflow-visible">
      {/* Decorative Blobs */}
      <div className="blob animate-float w-80 h-80 bg-accent -top-20 -right-20 opacity-30" />
      <div className="blob animate-float-slow w-64 h-64 bg-white/10 bottom-0 -left-10" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl text-white">
            Como funciona o serviço?
          </h2>
          <p className="mt-4 text-lg text-white/80 font-medium">
            Três passos simples para uma obra limpa.
          </p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Visual Trail Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-white/0 via-white/40 to-white/0 hidden sm:block" />

          <div className="space-y-16">
            {/* Step 1 */}
            <div className="relative flex items-start gap-8 group">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-primary text-2xl font-black shadow-xl z-10 group-hover:scale-110 transition-transform">
                1
              </div>
              <div className="pt-2">
                <h3 className="text-2xl font-extrabold text-white mb-3">Agende pelo Zap</h3>
                <p className="text-white/80 text-lg leading-relaxed max-w-xl">
                  Você chama nossa equipe no WhatsApp, informa o local e agenda a entrega dos tambores. Rápido e sem burocracia.
                </p>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="relative flex items-start gap-8 group">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-primary text-2xl font-black shadow-xl z-10 group-hover:scale-110 transition-transform">
                2
              </div>
              <div className="pt-2">
                <h3 className="text-2xl font-extrabold text-white mb-3">Nós Entregamos</h3>
                <p className="text-white/80 text-lg leading-relaxed max-w-xl">
                  Deixamos os tambores vazios e limpos exatamente onde você precisar na sua obra, sem ocupar a rua inteira.
                </p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="relative flex items-start gap-8 group pb-20">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-primary text-2xl font-black shadow-xl z-10 group-hover:scale-110 transition-transform">
                3
              </div>
              <div className="pt-2">
                <h3 className="text-2xl font-extrabold text-white mb-3">Coleta e Destino</h3>
                <p className="text-white/80 text-lg leading-relaxed max-w-xl">
                  Quando estiver cheio, a gente busca tudo e faz o descarte correto do seu entulho em locais certificados.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Truck Image Overlap - Positioned between blue and white bars */}
      <div className="absolute -bottom-24 right-[-5%] w-72 sm:w-96 md:w-[500px] z-30 pointer-events-none drop-shadow-[0_35px_60px_rgba(0,0,0,0.5)]">
        <img 
          src="https://raw.githubusercontent.com/leosabbadin/coletagynimagens/a46147d652daff171af96b4384188609327eeecd/Gemini_Generated_Image_xjkvjgxjkvjgxjkv.png"
          alt="Caminhão Coleta GYN 3D"
          className="w-full h-auto transform rotate-[-2deg] transition-transform duration-700 hover:rotate-0 hover:scale-105"
          data-ai-hint="truck construction"
        />
      </div>

      {/* Organic Wave Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[60px] fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
}
