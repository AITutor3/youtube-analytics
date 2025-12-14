import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'YouTube Analyzer',
  description: 'Analyze YouTube trends and channels',
};

import { LanguageProvider } from '@/context/LanguageContext';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
            <div className="layout">
            <Sidebar />
            <main className="main-content">
                {children}
            </main>
            </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
