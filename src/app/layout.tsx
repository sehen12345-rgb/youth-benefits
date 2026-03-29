import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-noto',
});

export const metadata: Metadata = {
  title: '청년혜택모아 - 자취 청년을 위한 정부 혜택 한눈에',
  description:
    '주거·금융·취업·문화·의료·교육·생활 분야의 청년 혜택을 한 곳에서 찾아보세요. 나에게 맞는 혜택을 맞춤 진단으로 확인하세요.',
  keywords: ['청년 혜택', '자취생 혜택', '청년 지원금', '청년 월세', '청년도약계좌', '국가장학금'],
  openGraph: {
    title: '청년혜택모아',
    description: '자취 청년을 위한 정부 혜택 한눈에',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={notoSansKR.variable}>
      <body className="min-h-screen bg-gray-50 font-sans antialiased">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
