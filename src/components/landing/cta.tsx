import { Button } from '@/components/ui/button';
import Link from 'next/link';

const Cta = () => {
  return (
    <section id="cta" className="py-20 md:py-28">
      <div className="container text-center max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">
          Start Your Intelligence Upgrade.
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Join the pioneers of tomorrow and unlock your full potential with Stark AI.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button size="lg" asChild className="text-lg px-8 py-6">
            <Link href="#pricing">Get Started Now</Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent backdrop-blur-sm text-lg px-8 py-6">
            See Plans
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Cta;
