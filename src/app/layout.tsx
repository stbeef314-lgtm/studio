import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { CartProvider } from '@/context/cart-context';
import Header from '@/components/layout/header';

export const metadata: Metadata = {
  title: 'Stark AI - Upgrade Your Intelligence',
  description: 'Stark AI is a personal digital intelligence for creators, businesses, and teams.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased animate-background-pan">
        <CartProvider>
          <div className="relative min-h-screen w-full overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              {/* Original Shapes */}
              <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl animate-float animate-spin-slow"></div>
              <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/20 rounded-full filter blur-3xl animate-float animation-delay-4000 animate-spin-medium"></div>
              <div className="absolute top-1/2 right-1/2 w-48 h-48 bg-secondary/20 rounded-full filter blur-2xl animate-float animation-delay-2000 animate-spin-fast"></div>

              {/* New Shapes for more visual flair */}
              <div className="absolute top-10 right-20 w-80 h-80 bg-primary/25 rounded-2xl filter blur-3xl animate-float animation-delay-1000 animate-spin-medium"></div>
              <div className="absolute bottom-10 left-20 w-96 h-96 bg-accent/25 rounded-full filter blur-3xl animate-float animation-delay-5000 animate-spin-slow"></div>
              <div className="absolute bottom-1/3 left-1/2 w-56 h-56 bg-primary/10 rounded-full filter blur-2xl animate-float animation-delay-3000 animate-spin-fast"></div>
              <div className="absolute top-1/3 right-1/3 w-60 h-60 bg-secondary/15 rounded-xl filter blur-3xl animate-float animation-delay-6000 animate-spin-medium"></div>
            </div>
            <div className="relative z-10 flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow">
                {children}
              </main>
            </div>
          </div>
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
