import { useState } from 'react';
import './FeaturedListings.css';

const listings = [
  {
    id: 1,
    title: 'Modern Estate in Beverly Hills',
    address: '1234 Sunset Boulevard, Beverly Hills, CA 90210',
    price: 8500000,
    beds: 6,
    baths: 8,
    sqft: 9500,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
    featured: true,
  },
  {
    id: 2,
    title: 'Villa with Ocean Views',
    address: '567 Pacific Coast Highway, Malibu, CA 90265',
    price: 12750000,
    beds: 5,
    baths: 6,
    sqft: 7200,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
    featured: true,
  },
  {
    id: 3,
    title: 'Elegant Mediterranean Mansion',
    address: '890 Stone Canyon Road, Bel Air, CA 90077',
    price: 15900000,
    beds: 7,
    baths: 9,
    sqft: 12000,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
    featured: true,
  },
  {
    id: 4,
    title: 'Architectural Masterpiece',
    address: '234 Mulholland Drive, Hollywood Hills, CA 90068',
    price: 6200000,
    beds: 4,
    baths: 5,
    sqft: 5800,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
    featured: false,
  },
  {
    id: 5,
    title: 'Luxury Penthouse Suite',
    address: '100 Wilshire Boulevard, Santa Monica, CA 90401',
    price: 4500000,
    beds: 3,
    baths: 4,
    sqft: 4200,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
    featured: false,
  },
  {
    id: 6,
    title: 'Serene Garden Estate',
    address: '456 Amalfi Drive, Pacific Palisades, CA 90272',
    price: 9800000,
    beds: 5,
    baths: 6,
    sqft: 8500,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
    featured: false,
  },
];

const FeaturedListings = () => {
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section id="listings" className="featured-listings section">
      <div className="container">
        <div className="section-title">
          <h2>Featured Properties</h2>
          <div className="divider"></div>
          <p>Discover exceptional homes in the most sought-after neighborhoods</p>
        </div>

        <div className="listings-grid">
          {listings.map((listing) => (
            <article key={listing.id} className={`listing-card ${listing.featured ? 'featured' : ''}`}>
              <div className="listing-image">
                <img src={listing.image} alt={listing.title} loading="lazy" />
                <div className="listing-price">{formatPrice(listing.price)}</div>
                <button
                  className={`listing-favorite ${favorites.includes(listing.id) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(listing.id)}
                  aria-label={favorites.includes(listing.id) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill={favorites.includes(listing.id) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
                {listing.featured && <span className="listing-badge">Featured</span>}
              </div>
              <div className="listing-content">
                <h3>{listing.title}</h3>
                <p className="listing-address">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  {listing.address}
                </p>
                <div className="listing-details">
                  <span>
                    <strong>{listing.beds}</strong> Beds
                  </span>
                  <span>
                    <strong>{listing.baths}</strong> Baths
                  </span>
                  <span>
                    <strong>{listing.sqft.toLocaleString()}</strong> Sq Ft
                  </span>
                </div>
                <a href="#" className="btn btn-secondary listing-btn">View Details</a>
              </div>
            </article>
          ))}
        </div>

        <div className="listings-cta">
          <a href="#" className="btn btn-primary">View All Listings</a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;
