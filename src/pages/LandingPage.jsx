import Hero from '../components/Hero/Hero';
import SearchBar from '../components/SearchBar/SearchBar';
import About from '../components/About/About';
import Cities from '../components/Cities/Cities';
import Properties from '../components/Properties/Properties';
import Agents from '../components/Agents/Agents';
import Testimonials from '../components/Testimonials/Testimonials';
import Footer from '../components/Footer/Footer';
import AnimatedSection from '../components/common/AnimatedSection';
import '../App.css';

export default function LandingPage() {
  return (
    <>
      <Hero />
      <div className="light-sections">
        <AnimatedSection animation="blur-up">
          <SearchBar />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={80}>
          <About />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={80}>
          <Cities />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={80}>
          <Properties />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={80}>
          <Agents />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={80}>
          <Testimonials />
        </AnimatedSection>
      </div>
      <AnimatedSection animation="fade-up">
        <Footer />
      </AnimatedSection>
    </>
  );
}
