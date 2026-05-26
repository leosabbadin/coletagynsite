import React from 'react';
import { Package, Timer, PiggyBank, Truck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    title: "Cabe em qualquer lugar",
    description: "Ideal para calçadas apertadas e garagens, diferente de caçambas gigantes que ocupam muito espaço.",
    icon: Package,
    color: "text-primary",
  },
  {
    title: "Preço Justo",
    description: "Economize de verdade! Pague apenas pelo volume de pequenos entulhos sem taxas abusivas.",
    icon: PiggyBank,
    color: "text-accent",
  },
  {
    title: "Agilidade Máxima",
    description: "Pediu, chegou. Coleta e entrega rápida para você não parar o serviço e manter a obra limpa.",
    icon: Timer,
    color: "text-primary",
  },
  {
    title: "Destino Correto",
    description: "Buscamos e levamos seu entulho para o descarte ecológico certificado. Sustentabilidade garantida.",
    icon: Truck,
    color: "text-accent",
  },
];

export function Features() {
  return (
    <section className="bg-white py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Por que escolher nossos tambores?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A solução inteligente para quem quer praticidade e economia na reforma.
          </p>
        </div>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Card key={index} className="border-none shadow-md hover:shadow-lg transition-shadow bg-background/50">
              <CardHeader>
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white shadow-sm ${feature.color}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
