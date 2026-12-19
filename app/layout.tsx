import './globals.css';
import { Schibsted_Grotesk } from 'next/font/google';

const font = Schibsted_Grotesk({ subsets: ['latin'], display: 'swap' });
export const metadata = { title: 'Crystal People', description: 'Monthly performance check-ins' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={font.className}>{children}</body>
    </html>
  );
}
