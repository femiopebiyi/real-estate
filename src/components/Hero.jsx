import { useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [searchFilters, setSearchFilters] = useState({
    location: '',
    priceRange: '',
    propertyType: '',
  });

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching with filters:', searchFilters);
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-agent">
          <div className="agent-photo">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face" 
              alt="Alexandra Mitchell - Real Estate Agent"
            />
          </div>
        </div>
        
        <h1>Your Trusted Guide to<br /><span>Beverly Hills Real Estate</span></h1>
        <p className="hero-subtitle">
          Delivering exceptional results with personalized service for over 15 years
        </p>
        
        <form className="hero-search" onSubmit={handleSearch}>
          <div className="search-filters">
            <div className="search-field">
              <label>Location</label>
              <select 
                value={searchFilters.location}
                onChange={(e) => setSearchFilters({...searchFilters, location: e.target.value})}
              >
                <option value="">All Locations</option>
                <option value="beverly-hills">Beverly Hills</option>
                <option value="bel-air">Bel Air</option>
                <option value="hollywood-hills">Hollywood Hills</option>
                <option value="pacific-palisades">Pacific Palisades</option>
                <option value="malibu">Malibu</option>
                <option value="santa-monica">Santa Monica</option>
              </select>
            </div>
            
            <div className="search-field">
              <label>Price Range</label>
              <select 
                value={searchFilters.priceRange}
                onChange={(e) => setSearchFilters({...searchFilters, priceRange: e.target.value})}
              >
                <option value="">Any Price</option>
                <option value="0-1000000">Under $1M</option>
                <option value="1000000-2500000">$1M - $2.5M</option>
                <option value="2500000-5000000">$2.5M - $5M</option>
                <option value="5000000-10000000">$5M - $10M</option>
                <option value="10000000+">$10M+</option>
              </select>
            </div>
            
            <div className="search-field">
              <label>Property Type</label>
              <select 
                value={searchFilters.propertyType}
                onChange={(e) => setSearchFilters({...searchFilters, propertyType: e.target.value})}
              >
                <option value="">All Types</option>
                <option value="single-family">Single Family</option>
                <option value="condo">Condo</option>
                <option value="townhouse">Townhouse</option>
                <option value="penthouse">Penthouse</option>
                <option value="estate">Estate</option>
              </select>
            </div>
            
            <button type="submit" className="btn btn-primary search-btn">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              Search
            </button>
          </div>
        </form>
        
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">$250M+</span>
            <span className="stat-label">Total Sales Volume</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Homes Sold</span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years Experience</span>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll">
        <span>Scroll to explore</span>
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;
