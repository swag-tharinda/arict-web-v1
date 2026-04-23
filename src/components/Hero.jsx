import './Hero.css';
import megaphoneImage from '../assets/megaphone.png';

const Hero = () => {
  return (
    <section className="hero container reveal">
      <div className="hero-content">
        <h1 className="hero-title">Navigating the digital landscape for success</h1>
        <p className="hero-description">
          Our digital marketing agency helps businesses grow and succeed online through a range of services including SEO, PPC, social media marketing, and content creation.
        </p>
        <button className="btn btn-primary hero-btn">Book a consultation</button>
      </div>
      <div className="hero-image-container">
        <img src={megaphoneImage} alt="Marketing Megaphone" className="hero-image" />
        {/* Subtle decorative elements could be added here */}
      </div>
    </section>
  );
};

export default Hero;
