import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'IYWAN — International Women and Youth in Aquaculture Network',
    template: '%s — IYWAN',
  },
  description: 'Connecting People. Creating Opportunities. Transforming Aquaculture.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
