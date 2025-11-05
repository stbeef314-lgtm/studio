'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 flex items-center justify-center min-h-[60vh]">
      <div className="absolute inset-0 bg-background/50 backdrop-blur-sm"></div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full filter blur-3xl animate-float animate-spin-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/20 rounded-full filter blur-3xl animate-float animation-delay-4000 animate-spin-medium"></div>
        <div className="absolute top-1/2 right-1/2 w-48 h-48 bg-secondary/20 rounded-full filter blur-2xl animate-float animation-delay-2000 animate-spin-fast"></div>
      </div>
      <div className="container relative z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">
          Stark AI — Upgrade Your Intelligence.
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground font-light tracking-wide">
          Autonomous. Creative. Effortless.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild>
            <Link href="#pricing">Get Started</Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent backdrop-blur-sm">
            Explore Plans
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;