import HeroSection from '@/components/HeroSection';
import ServicesGrid from '@/components/ServicesGrid';
import WhyChooseUs from '@/components/WhyChooseUs';
import TrustBadges from '@/components/TrustBadges';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <ServicesGrid />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  );
}
