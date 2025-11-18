import Hero from "../components/Hero";
import Stats from "../components/Stats";
import FeatureGrid from "../components/FeatureGrid";
import Workflow from "../components/Workflow";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import CTASection from "../components/CTASection";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <FeatureGrid />
        <Workflow />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
