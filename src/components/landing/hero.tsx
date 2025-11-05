'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const heroBg = PlaceHolderImages.find(p => p.id === "hero-bg");
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {heroBg && (
        <Image
          src={heroBg.imageUrl}
          alt={heroBg.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroBg.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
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
