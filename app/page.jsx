import SiteLayout from "../components/SiteLayout";
import Hero from "../components/Hero";
import Packages from "../components/Packages";
import Portfolio from "../components/Portfolio";
import ComboPackage from "../components/ComboPackage";
import DesignFeatures from "../components/DesignFeatures";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import CallToAction from "../components/CallToAction";

export default function Home() {
  return (
    <SiteLayout>
      <Hero />
      <Packages />
      <Portfolio />
      <ComboPackage />
      <DesignFeatures />
      <WhyChooseUs />
      <CallToAction />
      <Testimonials />
    </SiteLayout>
  );
}
