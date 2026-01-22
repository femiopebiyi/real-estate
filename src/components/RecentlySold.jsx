import { useState } from 'react';
import './RecentlySold.css';

const soldProperties = [
  {
    id: 1,
    address: '1520 Gilcrest Drive, Beverly Hills',
    soldPrice: 8750000,
    originalPrice: 8500000,
    soldDate: 'December 2025',
    beds: 6,
    baths: 8,
    sqft: 9200,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&h=400&fit=crop',
    daysOnMarket: 18,
  },
  {
    id: 2,
    address: '324 Copa De Oro Road, Bel Air',
    soldPrice: 12500000,
    originalPrice: 12900000,
    soldDate: 'December 2025',
    beds: 7,
    baths: 9,
    sqft: 11500,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop',
    daysOnMarket: 32,
  },
  {
    id: 3,
    address: '8921 Wonderland Avenue, Hollywood Hills',
    soldPrice: 4200000,
    originalPrice: 4100000,
    soldDate: 'November 2025',
    beds: 4,
    baths: 5,
    sqft: 4800,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
    daysOnMarket: 14,
  },
  {
    id: 4,
    address: '22648 Pacific Coast Highway, Malibu',
    soldPrice: 15900000,
    originalPrice: 16500000,
    soldDate: 'November 2025',
    beds: 5,
    baths: 6,
    sqft: 6800,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&h=400&fit=crop',
    daysOnMarket: 45,
  },
  {
    id: 5,
    address: '710 Amalfi Drive, Pacific Palisades',
    soldPrice: 5600000,
    originalPrice: 5400000,
    soldDate: 'October 2025',
    beds: 5,
    baths: 6,
    sqft: 5500,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
    daysOnMarket: 21,
  },
];

const RecentlySold = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCards = 3;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + 1 >= soldProperties.length - visibleCards + 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - 1 < 0 ? soldProperties.length - visibleCards : prev - 1
    );
  };

  return (
    <section className="recently-sold-section section">
      <div className="container">
        <div className="section-header-row">
          <div className="section-title" style={{ marginBottom: 0 }}>
            <h2>Recently Sold</h2>
            <div className="divider" style={{ margin: '20px 0 0 0' }}></div>
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={prevSlide} aria-label="Previous">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6"/>
              </svg>
            </button>
            <button className="carousel-btn" onClick={nextSlide} aria-label="Next">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="carousel-container">
          <div
            className="carousel-track"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
            }}
          >
            {soldProperties.map((property) => (
              <article key={property.id} className="sold-card">
                <div className="sold-image">
                  <img src={property.image} alt={property.address} loading="lazy" />
                  <div className="sold-badge">SOLD</div>
                </div>
                <div className="sold-content">
                  <div className="sold-price-row">
                    <span className="sold-price">{formatPrice(property.soldPrice)}</span>
                    {property.soldPrice > property.originalPrice && (
                      <span className="sold-over">Over Asking!</span>
                    )}
                  </div>
                  <p className="sold-address">{property.address}</p>
                  <div className="sold-details">
                    <span>{property.beds} Beds</span>
                    <span>{property.baths} Baths</span>
                    <span>{property.sqft.toLocaleString()} Sq Ft</span>
                  </div>
                  <div className="sold-meta">
                    <span className="sold-date">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      {property.soldDate}
                    </span>
                    <span className="sold-days">{property.daysOnMarket} days on market</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RecentlySold;
