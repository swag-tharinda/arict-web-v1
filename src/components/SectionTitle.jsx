import './SectionTitle.css';

const SectionTitle = ({ title, description }) => {
  return (
    <div className="section-title-container container reveal">
      <h2 className="section-title">
        <span className="highlight-bg">{title}</span>
      </h2>
      <p className="section-description">{description}</p>
    </div>
  );
};

export default SectionTitle;
