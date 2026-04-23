import './CTABanner.css';
import ctaCharacterImg from '../assets/cta_character.png';

const CTABanner = () => {
  return (
    <section className="cta-banner-wrapper container reveal">
      <div className="cta-banner">
        <div className="cta-content">
          <h3 className="cta-title">Let's make things happen</h3>
          <p className="cta-description">
            Contact us today to learn more about how our digital marketing services can help your business grow and succeed online.
          </p>
          <button className="btn btn-primary cta-btn">Get your free proposal</button>
        </div>
        <div className="cta-image-container">
          <img src={ctaCharacterImg} alt="Abstract Character" className="cta-image" />
        </div>
      </div>
    </section>
  );
};

export default CTABanner;
