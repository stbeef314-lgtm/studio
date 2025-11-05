
import Footer from '@/components/layout/footer';
import Hero from '@/components/landing/hero';
import About from '@/components/landing/about';
import Features from '@/components/landing/features';
import Pricing from '@/components/landing/pricing';
import Testimonials from '@/components/landing/testimonials';
import Cta from '@/components/landing/cta';

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <Pricing />
      <Testimonials />
      <Cta />
      <Footer />
    </>
  );
}
