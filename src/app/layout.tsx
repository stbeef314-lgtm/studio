import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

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
        <div className="relative min-h-screen w-full overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl animate-float animate-spin-slow"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/20 rounded-full filter blur-3xl animate-float animation-delay-4000 animate-spin-medium"></div>
            <div className="absolute top-1/2 right-1/2 w-48 h-48 bg-secondary/20 rounded-full filter blur-2xl animate-float animation-delay-2000 animate-spin-fast"></div>
          </div>
          <div className="relative z-10">
            {children}
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
