'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="container relative z-10 text-center">
        <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto mb-8">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute inset-4 bg-accent/20 rounded-full blur-2xl animate-pulse delay-200"></div>
          <div
            className="absolute inset-0 animate-float"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/50 via-accent/50 to-primary/50 opacity-70"></div>
            <div
              className="absolute inset-0 rounded-full border-2 border-accent/70 animate-spin-slow"
              style={{ transform: 'rotateX(75deg) rotateZ(0deg)' }}
            ></div>
            <div
              className="absolute inset-0 rounded-full border-t-2 border-b-2 border-primary/70 animate-spin-medium"
              style={{ transform: 'rotateX(75deg) rotateZ(60deg)' }}
            ></div>
            <div
              className="absolute inset-0 rounded-full border-l-2 border-r-2 border-accent/70 animate-spin-fast"
              style={{ transform: 'rotateX(75deg) rotateZ(120deg)' }}
            ></div>
          </div>
        </div>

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
