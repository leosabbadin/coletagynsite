"use client";

import React, { useState } from 'react';
import { generateMarketingCopy, type GenerateMarketingCopyOutput } from '@/ai/flows/generate-marketing-copy-flow';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Copy, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function AdminCopyPage() {
  const [loading, setLoading] = useState(false);
  const [variants, setVariants] = useState<GenerateMarketingCopyOutput>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    companyName: "COLETA GYN - Pequenos Entulhos",
    slogan: "Pequenos entulhos, grandes soluções!",
    serviceDescription: "Locação de tambores para obras, reformas e limpezas. Uma alternativa mais barata, prática e que ocupa menos espaço que uma caçamba tradicional.",
    serviceArea: "Goiânia e Região Metropolitana",
    conversionGoal: "Fazer o usuário clicar no botão do WhatsApp",
    targetAudience: "Pedreiros, empreiteiros e donos de casa fazendo pequenas reformas",
    languageStyle: "Direta, popular, clara e sem jargões difíceis. Foco em resolver o problema rápido.",
    numberOfVariants: 3
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await generateMarketingCopy(formData);
      setVariants(result);
    } catch (error) {
      toast({
        title: "Erro ao gerar cópia",
        description: "Ocorreu um problema ao processar o seu pedido de IA.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  }

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="container mx-auto py-10 px-4 max-w-5xl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <Sparkles className="text-primary" />
          Gerador de Copy - Coleta GYN
        </h1>
        <p className="text-muted-foreground">
          Ferramenta interna para gerar variações de headlines e subheadlines otimizadas para conversão.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Configurações da Campanha</CardTitle>
            <CardDescription>Ajuste os parâmetros para a IA gerar o melhor conteúdo.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Público Alvo</Label>
                <Input 
                  value={formData.targetAudience} 
                  onChange={e => setFormData({...formData, targetAudience: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label>Estilo de Linguagem</Label>
                <Input 
                  value={formData.languageStyle} 
                  onChange={e => setFormData({...formData, languageStyle: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label>Descrição do Serviço</Label>
                <Textarea 
                  rows={4}
                  value={formData.serviceDescription} 
                  onChange={e => setFormData({...formData, serviceDescription: e.target.value})} 
                />
              </div>
              <div className="space-y-2">
                <Label>Número de Variantes</Label>
                <Input 
                  type="number"
                  value={formData.numberOfVariants} 
                  onChange={e => setFormData({...formData, numberOfVariants: parseInt(e.target.value)})} 
                />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Gerando...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Gerar Variações
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Variações Geradas
            {variants.length > 0 && <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded">{variants.length}</span>}
          </h2>
          
          {variants.length === 0 && !loading && (
            <div className="h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-muted-foreground bg-muted/20">
              <Sparkles className="h-10 w-10 mb-2 opacity-20" />
              <p>Preencha os dados e clique em gerar.</p>
            </div>
          )}

          {loading && (
             <div className="space-y-4">
               {[1, 2].map(i => (
                 <Card key={i} className="animate-pulse">
                   <CardHeader>
                     <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
                     <div className="h-4 bg-muted rounded w-1/2"></div>
                   </CardHeader>
                 </Card>
               ))}
             </div>
          )}

          {variants.map((v, i) => (
            <Card key={i} className="border-primary/20 shadow-sm relative group">
              <CardHeader>
                <CardTitle className="text-lg text-primary">{v.headline}</CardTitle>
                <CardDescription className="text-foreground leading-relaxed">
                  {v.subHeadline}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end pt-0">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => copyToClipboard(`${v.headline}\n${v.subHeadline}`, i)}
                  className="text-muted-foreground hover:text-primary"
                >
                  {copiedIndex === i ? (
                    <><Check className="h-4 w-4 mr-1 text-green-500" /> Copiado</>
                  ) : (
                    <><Copy className="h-4 w-4 mr-1" /> Copiar Cópia</>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
