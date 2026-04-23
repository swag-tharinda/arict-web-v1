import './CaseStudies.css';
import SectionTitle from './SectionTitle';

const CaseStudies = () => {
  const caseStudies = [
    {
      description: "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
    },
    {
      description: "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
    },
    {
      description: "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
    }
  ];

  return (
    <section className="case-studies-section" id="cases">
      <SectionTitle 
        title="Case study" 
        description="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies" 
      />
      
      <div className="case-studies-container container reveal">
        <div className="case-studies-box">
          {caseStudies.map((study, index) => (
            <div key={index} className="case-study-item">
              <p className="case-study-desc">{study.description}</p>
              <a href="#case" className="learn-more-link">
                Learn more
                <span className="learn-more-arrow">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
