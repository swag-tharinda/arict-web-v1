import './CompanyLogos.css';

const CompanyLogos = () => {
  const logos = ['amazon', 'dribbble', 'HubSpot', 'Notion', 'NETFLIX', 'zoom'];
  
  return (
    <section className="company-logos container reveal">
      {logos.map((logo, index) => (
        <div key={index} className={`logo-item logo-${logo.toLowerCase()}`}>
          {logo}
        </div>
      ))}
    </section>
  );
};

export default CompanyLogos;
