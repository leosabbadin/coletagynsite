import React from 'react';
import { MessageSquare, Container, Trash2 } from 'lucide-react';

export function Steps() {
  return (
    <section className="bg-primary py-20 text-white">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Como funciona o serviço?
          </h2>
          <p className="mt-4 text-lg opacity-90">
            Simples, rápido e sem burocracia.
          </p>
        </div>
        
        <div className="relative grid gap-12 lg:grid-cols-3">
          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary text-3xl font-bold shadow-xl">
              1
            </div>
            <h3 className="mb-3 text-xl font-bold">Agenda pelo Zap</h3>
            <p className="opacity-90 max-w-xs">
              Você chama nossa equipe no WhatsApp, informa o local e agenda a entrega dos tambores.
            </p>
          </div>
          
          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary text-3xl font-bold shadow-xl">
              2
            </div>
            <h3 className="mb-3 text-xl font-bold">Nós Entregamos</h3>
            <p className="opacity-90 max-w-xs">
              Deixamos os tambores vazios e limpos exatamente onde você precisar na sua obra.
            </p>
          </div>
          
          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white text-primary text-3xl font-bold shadow-xl">
              3
            </div>
            <h3 className="mb-3 text-xl font-bold">Coleta e Destino</h3>
            <p className="opacity-90 max-w-xs">
              Quando estiver cheio, a gente busca tudo e faz o descarte correto do seu entulho.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
