import './AboutMe.css';

const AboutMe = () => {
  const credentials = [
    { icon: '🏆', label: 'Top 1% Producer', value: '2020-2025' },
    { icon: '🎓', label: 'Certified Luxury Home Specialist', value: 'CLHS' },
    { icon: '📜', label: 'Licensed Real Estate Broker', value: 'CA DRE# 01234567' },
    { icon: '🤝', label: 'Certified Negotiation Expert', value: 'CNE' },
  ];

  const stats = [
    { number: '15+', label: 'Years of Experience' },
    { number: '500+', label: 'Homes Sold' },
    { number: '$250M+', label: 'Total Sales Volume' },
    { number: '98%', label: 'Client Satisfaction' },
  ];

  return (
    <section id="about" className="about-section section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <div className="image-frame">
              <img 
                src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&h=800&fit=crop&crop=face" 
                alt="Alexandra Mitchell - Beverly Hills Real Estate Agent"
              />
            </div>
            <div className="image-accent"></div>
          </div>
          
          <div className="about-content">
            <span className="about-label">About Me</span>
            <h2>Alexandra Mitchell</h2>
            <div className="divider" style={{ margin: '20px 0' }}></div>
            <h3>Your Beverly Hills Real Estate Expert</h3>
            
            <p className="about-intro">
              With over 15 years of experience in luxury real estate, I've built my reputation on 
              delivering exceptional results and creating lasting relationships with my clients. 
              My deep knowledge of Beverly Hills and the surrounding areas, combined with my 
              commitment to personalized service, ensures that every client receives the attention 
              they deserve.
            </p>
            
            <p>
              Born and raised in Los Angeles, I understand what makes each neighborhood unique. 
              Whether you're searching for a contemporary masterpiece in the Hollywood Hills, a 
              Mediterranean estate in Bel Air, or a beachfront property in Malibu, I have the 
              expertise and connections to help you find your perfect home.
            </p>
            
            <p>
              I believe that buying or selling a home should be an exciting journey, not a 
              stressful ordeal. That's why I guide my clients through every step of the process, 
              from initial consultation to closing and beyond.
            </p>
            
            <div className="about-credentials">
              {credentials.map((credential, index) => (
                <div key={index} className="credential">
                  <span className="credential-icon">{credential.icon}</span>
                  <div className="credential-text">
                    <span className="credential-label">{credential.label}</span>
                    <span className="credential-value">{credential.value}</span>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="about-cta">
              <a href="#contact" className="btn btn-primary">Schedule a Consultation</a>
              <a href="#" className="btn btn-secondary">Download My Bio</a>
            </div>
          </div>
        </div>
        
        <div className="about-stats">
          {stats.map((stat, index) => (
            <div key={index} className="about-stat">
              <span className="about-stat-number">{stat.number}</span>
              <span className="about-stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
