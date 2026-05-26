import React from 'react';
import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

export function Header() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tighter">
            <span className="text-primary">COLETA</span>{' '}
            <span className="text-accent">GYN</span>
          </span>
        </div>
        
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm" className="hidden sm:flex border-primary text-primary hover:bg-primary/10">
            <WhatsAppIcon className="mr-2 h-4 w-4" />
            Falar com Atendente
          </Button>
          <Button size="icon" variant="outline" className="flex sm:hidden border-primary text-primary">
            <WhatsAppIcon className="h-5 w-5" />
          </Button>
        </a>
      </div>
    </header>
  );
}
