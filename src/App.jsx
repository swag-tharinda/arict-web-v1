import { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CompanyLogos from './components/CompanyLogos';
import Services from './components/Services';
import CTABanner from './components/CTABanner';
import CaseStudies from './components/CaseStudies';

function App() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.reveal');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <CompanyLogos />
        <Services />
        <CTABanner />
        <CaseStudies />
        {/* We will add more components here */}
      </main>
    </>
  );
}

export default App;
