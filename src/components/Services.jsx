import './Services.css';
import SectionTitle from './SectionTitle';

const Services = () => {
  const services = [
    {
      titleLine1: 'Search engine',
      titleLine2: 'optimization',
      bgColor: 'light',
      titleBg: 'green',
      iconUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    },
    {
      titleLine1: 'Pay per click',
      titleLine2: 'advertising',
      bgColor: 'dark',
      titleBg: 'white',
      iconUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23b9ff66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>',
    },
    {
      titleLine1: 'Social media',
      titleLine2: 'marketing',
      bgColor: 'dark',
      titleBg: 'white',
      iconUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="%23b9ff66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    },
    {
      titleLine1: 'E-mail',
      titleLine2: 'marketing',
      bgColor: 'light',
      titleBg: 'green',
      iconUrl: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>',
    }
  ];

  return (
    <section className="services" id="services">
      <SectionTitle 
        title="Services" 
        description="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:" 
      />
      
      <div className="services-grid container reveal">
        {services.map((service, index) => (
          <div key={index} className={`service-card card-${service.bgColor}`}>
            <div className="service-info">
              <h3 className="service-title">
                <span className={`title-bg-${service.titleBg}`}>{service.titleLine1}</span><br />
                <span className={`title-bg-${service.titleBg}`}>{service.titleLine2}</span>
              </h3>
              
              <a href="#learn-more" className={`learn-more ${service.bgColor === 'dark' ? 'text-white' : 'text-dark'}`}>
                <span className={`arrow-icon ${service.bgColor === 'dark' ? 'icon-light' : 'icon-dark'}`}></span>
                Learn more
              </a>
            </div>
            
            <div className="service-illustration">
               <div className="icon-wrapper" style={{backgroundImage: `url('${service.iconUrl}')`}}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
