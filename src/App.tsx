import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileStickyCta } from './components/layout/MobileStickyCta';

import { Hero } from './components/sections/Hero';
import { TrustStrip } from './components/sections/TrustStrip';
import { ValueSection } from './components/sections/ValueSection';
import { AIConsultSection } from './components/sections/AIConsultSection';
import { CatalogSection } from './components/sections/CatalogSection';
import { CalculatorSection } from './components/sections/CalculatorSection';
import { HowItWorks } from './components/sections/HowItWorks';
import { RealWorks } from './components/sections/RealWorks';
import { WhyUs } from './components/sections/WhyUs';
import { SocialProof } from './components/sections/SocialProof';
import { Faq } from './components/sections/Faq';
import { FinalCta } from './components/sections/FinalCta';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pb-20 md:pb-0">
        <Hero />
        <TrustStrip />
        <ValueSection />
        <AIConsultSection />
        <CatalogSection />
        <CalculatorSection />
        <HowItWorks />
        <RealWorks />
        <WhyUs />
        <SocialProof />
        <Faq />
        <FinalCta />
      </main>

      <Footer />
      <MobileStickyCta />
    </div>
  );
}

export default App;
