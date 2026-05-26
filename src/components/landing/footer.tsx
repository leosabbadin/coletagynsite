import React from 'react';
import { WhatsAppIcon } from '@/components/whatsapp-icon';

export function Footer() {
  const WHATSAPP_LINK = "https://wa.me/5562992723700";
  const year = new Date().getFullYear();

  return (
    <footer className="bg-background border-t py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <span className="text-2xl font-bold tracking-tighter">
              <span className="text-primary">COLETA</span>{' '}
              <span className="text-accent">GYN</span>
            </span>
            <p className="mt-2 text-muted-foreground font-medium">
              Pequenos entulhos, grandes soluções!
            </p>
          </div>
          
          <div className="flex flex-col items-center gap-4 md:items-end">
            <p className="text-sm font-semibold text-primary">
              Atendemos toda Goiânia e região metropolitana.
            </p>
            <a 
              href={WHATSAPP_LINK} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-bold text-accent hover:underline"
            >
              <WhatsAppIcon className="h-5 w-5" />
              (62) 99272-3700
            </a>
          </div>
        </div>
        
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {year} Coleta GYN Pro. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
