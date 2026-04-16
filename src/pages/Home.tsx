import Hero from '../components/sections/Hero';
import ExpertiseIntro from '../components/sections/ExpertiseIntro';
import Process from '../components/sections/Process';
import IndustryFocus from '../components/sections/IndustryFocus';
import TeamExpertise from '../components/sections/TeamExpertise';
import Testimonials from '../components/sections/Testimonials';
import BrandsGrid from '../components/sections/BrandsGrid';
import DesignExpertise from '../components/sections/DesignExpertise';
import FAQ from '../components/sections/FAQ';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-slate-50">
      <Hero />
      <ExpertiseIntro />
      <Process />
      <IndustryFocus />
      <TeamExpertise />
      <Testimonials />
      <BrandsGrid />
      <DesignExpertise />
      <FAQ />
      <ContactSection />
    </div>
  );
}
