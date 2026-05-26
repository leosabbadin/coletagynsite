import React from 'react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function Footer() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";
  const year = new Date().getFullYear();
  const logo = PlaceHolderImages.find(img => img.id === 'main-logo');

  return (
    <footer className="relative bg-background pt-24 pb-12 overflow-hidden">
      {/* Decorative Blob */}
      <div className="blob w-64 h-64 bg-primary/10 -bottom-20 right-0" />
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-between gap-12 md:flex-row pb-12 border-b border-primary/10">
          <div className="text-center md:text-left">
            {logo ? (
              <Image 
                src={logo.imageUrl} 
                alt="Coleta GYN Logo" 
                width={200} 
                height={60} 
                className="h-12 w-auto object-contain mx-auto md:mx-0"
                data-ai-hint={logo.imageHint}
              />
            ) : (
              <span className="text-3xl font-black tracking-tighter">
                <span className="text-primary">COLETA</span>{' '}
                <span className="text-accent">GYN</span>
              </span>
            )}
            <p className="mt-4 text-lg text-muted-foreground font-bold italic">
              "Pequenos entulhos, grandes soluções!"
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-6 md:items-end">
            <p className="text-sm font-black text-primary tracking-widest uppercase bg-primary/5 px-4 py-2 rounded-full">
              Goiânia e Região Metropolitana
            </p>
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-2xl font-black text-accent hover:text-accent/80 transition-colors"
            >
              <div className="bg-accent/10 p-2 rounded-xl">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              (62) 99272-3700
            </a>
          </div>
        </div>
        
        <div className="mt-12 text-center text-sm font-medium text-muted-foreground/60">
          <p>© {year} Coleta GYN Pro. Todos os direitos reservados.</p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.2em]">Sustentabilidade e Praticidade para sua Reforma</p>
        </div>
      </div>
    </footer>
  );
}
