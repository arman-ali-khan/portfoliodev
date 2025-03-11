import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Portfolio } from '@/components/sections/portfolio';
import { Services } from '@/components/sections/services';
import { Contact } from '@/components/sections/contact';
import { Testimonials } from '@/components/sections/testimonials';
import { Resume } from '@/components/sections/resume';
import { Footer } from '@/components/sections/footer';
import { Navigation } from '@/components/navigation';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Portfolio />
      <Services />
      <Testimonials />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
}