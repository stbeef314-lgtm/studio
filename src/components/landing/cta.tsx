import { Button } from '@/components/ui/button';
import Link from 'next/link';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.487 5.235 3.487 8.413.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.885-.002 2.024.63 3.891 1.697 5.661l-1.155 4.224 4.272-1.124z" />
  </svg>
);

const Cta = () => {
  return (
    <section id="cta" className="py-20 md:py-28">
      <div className="container text-center max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-black tracking-tighter bg-gradient-to-br from-white to-zinc-400 bg-clip-text text-transparent">
          Start Your Intelligence Upgrade.
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Join the pioneers of tomorrow and unlock your full potential with Stark AI.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild className="text-lg px-8 py-6">
            <Link href="#pricing">Get Started Now</Link>
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent backdrop-blur-sm text-lg px-8 py-6">
            See Plans
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="bg-green-500/10 border-green-500/20 hover:bg-green-500/20 text-white backdrop-blur-sm text-lg px-8 py-6"
          >
            <Link href="https://wa.me/27123456789" target="_blank">
              <WhatsAppIcon className="mr-2 h-6 w-6" />
              Get a Quote
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Cta;
