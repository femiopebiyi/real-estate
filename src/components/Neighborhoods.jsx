import './Neighborhoods.css';

const neighborhoods = [
  {
    id: 1,
    name: 'Beverly Hills',
    description: 'World-renowned for luxury estates, designer boutiques, and celebrity residents. Home to iconic Rodeo Drive.',
    image: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=600&h=400&fit=crop',
    avgPrice: '$8.5M',
    listings: 42,
  },
  {
    id: 2,
    name: 'Bel Air',
    description: 'Ultra-exclusive enclave featuring sprawling estates with unparalleled privacy and stunning city views.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop',
    avgPrice: '$12.2M',
    listings: 28,
  },
  {
    id: 3,
    name: 'Hollywood Hills',
    description: 'Architectural gems nestled in the hills, offering breathtaking panoramic views and modern design.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600&h=400&fit=crop',
    avgPrice: '$4.8M',
    listings: 56,
  },
  {
    id: 4,
    name: 'Malibu',
    description: 'Iconic beachfront living with world-class surf breaks, celebrity neighbors, and coastal luxury.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
    avgPrice: '$6.9M',
    listings: 35,
  },
  {
    id: 5,
    name: 'Pacific Palisades',
    description: 'Family-friendly coastal community with excellent schools, hiking trails, and village charm.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop',
    avgPrice: '$5.2M',
    listings: 31,
  },
  {
    id: 6,
    name: 'Santa Monica',
    description: 'Vibrant beach city offering urban amenities, cultural attractions, and stunning oceanfront properties.',
    image: 'https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?w=600&h=400&fit=crop',
    avgPrice: '$3.8M',
    listings: 48,
  },
];

const Neighborhoods = () => {
  return (
    <section id="neighborhoods" className="neighborhoods-section section bg-light">
      <div className="container">
        <div className="section-title">
          <h2>Explore Neighborhoods</h2>
          <div className="divider"></div>
          <p>Discover the unique character and lifestyle of each prestigious community</p>
        </div>

        <div className="neighborhoods-grid">
          {neighborhoods.map((neighborhood) => (
            <a key={neighborhood.id} href="#" className="neighborhood-card">
              <div className="neighborhood-image">
                <img src={neighborhood.image} alt={neighborhood.name} loading="lazy" />
                <div className="neighborhood-overlay"></div>
              </div>
              <div className="neighborhood-content">
                <h3>{neighborhood.name}</h3>
                <p>{neighborhood.description}</p>
                <div className="neighborhood-stats">
                  <div className="neighborhood-stat">
                    <span className="stat-value">{neighborhood.avgPrice}</span>
                    <span className="stat-label">Avg. Price</span>
                  </div>
                  <div className="neighborhood-stat">
                    <span className="stat-value">{neighborhood.listings}</span>
                    <span className="stat-label">Active Listings</span>
                  </div>
                </div>
                <span className="neighborhood-link">
                  Explore Area
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Neighborhoods;
