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
    <div className="page page-enter">
      <Hero />
      <div className="light-sections">
        <AnimatedSection animation="fade-up">
          <SearchBar />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={100}>
          <About />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={100}>
          <Cities />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={100}>
          <Properties />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={100}>
          <Agents />
        </AnimatedSection>
        <AnimatedSection animation="fade-up" delay={100}>
          <Testimonials />
        </AnimatedSection>
      </div>
      <AnimatedSection animation="fade-up">
        <Footer />
      </AnimatedSection>
    </div>
  );
}
