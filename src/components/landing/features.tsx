import React from 'react';
import { Package, Timer, PiggyBank, Truck } from 'lucide-react';

const features = [
  {
    title: "Cabe em qualquer lugar",
    description: "Ideal para calçadas apertadas e garagens, diferente de caçambas gigantes que ocupam muito espaço.",
    icon: Package,
    color: "bg-primary/10 text-primary",
    blobColor: "bg-primary/5",
  },
  {
    title: "Preço Justo",
    description: "Economize de verdade! Pague apenas pelo volume de pequenos entulhos sem taxas abusivas.",
    icon: PiggyBank,
    color: "bg-accent/10 text-accent",
    blobColor: "bg-accent/5",
  },
  {
    title: "Agilidade Máxima",
    description: "Pediu, chegou. Coleta e entrega rápida para você não parar o serviço e manter a obra limpa.",
    icon: Timer,
    color: "bg-primary/10 text-primary",
    blobColor: "bg-primary/5",
  },
  {
    title: "Destino Correto",
    description: "Buscamos e levamos seu entulho para o descarte ecológico certificado. Sustentabilidade garantida.",
    icon: Truck,
    color: "bg-accent/10 text-accent",
    blobColor: "bg-accent/5",
  },
];

export function Features() {
  return (
    <section className="relative py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-20 text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl mb-6">
            A solução inteligente para sua reforma
          </h2>
          <p className="text-lg text-muted-foreground font-medium">
            Esqueça as caçambas rígidas e caras. Nossos tambores se adaptam ao fluxo da sua obra.
          </p>
        </div>
        
        <div className="flex flex-col gap-12 sm:gap-24">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="relative flex-1 flex justify-center">
                <div className={`organic-shape w-64 h-64 sm:w-80 sm:h-80 ${feature.blobColor} absolute animate-float`} />
                <div className={`relative z-10 w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center rounded-3xl ${feature.color} shadow-sm backdrop-blur-sm`}>
                  <feature.icon className="h-10 w-10 sm:h-14 sm:w-14" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl sm:text-3xl font-extrabold mb-4 text-foreground">{feature.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-md mx-auto md:mx-0">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
