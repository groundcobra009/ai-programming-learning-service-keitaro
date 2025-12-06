import type { Metadata } from 'next';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'CodeMentor AI - AIコードレビューで効率的にプログラミング学習',
  description:
    'AIがあなたのコードを24時間いつでもレビュー。改善点の指摘から修正例まで、独学でも確実にプログラミングスキルが身につきます。',
  keywords: 'プログラミング学習, コードレビュー, AI, 独学, エンジニア転職',
  openGraph: {
    title: 'CodeMentor AI',
    description: 'AIがあなたのコードをプロレベルに導く',
    type: 'website',
    locale: 'ja_JP',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

