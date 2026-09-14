import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Romantic Jacuzzi 1BHK Candolim | Mirashya UG10 - Airbnb',
  description: 'Entire serviced apartment in Candolim, Goa, India. Featuring private jacuzzi hot tub, pool, and fast wifi.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
