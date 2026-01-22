import { useState } from 'react';
import './HomeValuation.css';

const HomeValuation = () => {
  const [address, setAddress] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Valuation request for:', address);
  };

  return (
    <section id="valuation" className="valuation-section">
      <div className="valuation-background">
        <div className="valuation-overlay"></div>
      </div>
      
      <div className="container valuation-content">
        <div className="valuation-text">
          <span className="valuation-label">Free Home Valuation</span>
          <h2>What's Your Home Worth?</h2>
          <div className="divider" style={{ margin: '20px 0' }}></div>
          <p>
            Get a complimentary, no-obligation market analysis of your home. 
            I'll provide you with a comprehensive report including recent comparable 
            sales, current market conditions, and a personalized pricing strategy.
          </p>
          
          <ul className="valuation-benefits">
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Detailed market analysis
            </li>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Recent comparable sales data
            </li>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              Personalized marketing strategy
            </li>
            <li>
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              No obligation whatsoever
            </li>
          </ul>
        </div>
        
        <div className="valuation-form-container">
          <form className="valuation-form" onSubmit={handleSubmit}>
            <h3>Get Your Free Report</h3>
            <p>Enter your property address to get started</p>
            
            <div className="form-group">
              <label htmlFor="address">Property Address</label>
              <input
                type="text"
                id="address"
                placeholder="123 Main Street, Beverly Hills, CA"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="John Smith" required />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" placeholder="(555) 123-4567" required />
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" placeholder="john@example.com" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="timeline">When are you looking to sell?</label>
              <select id="timeline">
                <option value="">Select a timeline</option>
                <option value="asap">As soon as possible</option>
                <option value="1-3">Within 1-3 months</option>
                <option value="3-6">Within 3-6 months</option>
                <option value="6-12">Within 6-12 months</option>
                <option value="just-curious">Just curious</option>
              </select>
            </div>
            
            <button type="submit" className="btn btn-primary valuation-submit">
              Get My Free Valuation
            </button>
            
            <p className="form-disclaimer">
              By submitting, you agree to receive communications from Alexandra Mitchell Real Estate. 
              Your information is secure and will never be shared.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HomeValuation;
