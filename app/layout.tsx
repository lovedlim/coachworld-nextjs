import type { Metadata } from 'next';
import './globals.css';
import Navigation from '@/components/Navigation';

export const metadata: Metadata = {
  title: 'Coachworld - 코칭역량배양',
  description: '동부DNA 코칭 플랫폼',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-gray-100">
        <Navigation />
        <div className="flex">
          <main className="flex-1 ml-0 md:ml-64">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
