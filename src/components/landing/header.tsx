import React from 'react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export function Header() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";
  const logo = PlaceHolderImages.find(img => img.id === 'main-logo');

  return (
    <header className="fixed top-0 z-50 w-full px-4 py-4">
      <div className="container mx-auto flex h-16 items-center justify-between px-6 rounded-full bg-white/70 backdrop-blur-md border border-white/20 shadow-sm">
        <div className="flex items-center gap-2">
          {logo ? (
            <Image 
              src={logo.imageUrl} 
              alt="Coleta GYN Logo" 
              width={180} 
              height={50} 
              className="h-10 w-auto object-contain"
              data-ai-hint={logo.imageHint}
            />
          ) : (
            <span className="text-xl font-bold tracking-tighter sm:text-2xl">
              <span className="text-primary">COLETA</span>{' '}
              <span className="text-accent">GYN</span>
            </span>
          )}
        </div>
        
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
          <Button className="pill-button bg-primary text-white hover:bg-primary/90 hidden sm:flex">
            <WhatsAppIcon className="mr-2 h-4 w-4" />
            Falar com Atendente
          </Button>
          <Button size="icon" className="pill-button bg-primary text-white sm:hidden">
            <WhatsAppIcon className="h-5 w-5" />
          </Button>
        </a>
      </div>
    </header>
  );
}
