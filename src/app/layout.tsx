import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coleta GYN - Pequenos Entulhos',
  description: 'Aluguel de tambores para obras e reformas em Goiânia e Região Metropolitana. A solução rápida e barata para seu entulho.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground">{children}</body>
    </html>
  );
}
