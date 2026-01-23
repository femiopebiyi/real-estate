import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Michael & Sarah Johnson',
    role: 'Home Buyers - Beverly Hills',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: "Alexandra went above and beyond to help us find our dream home. Her knowledge of Beverly Hills is unmatched, and she found us a property that wasn't even on the market yet. We couldn't be happier with our new home!",
    property: 'Purchased $4.2M Estate',
  },
  {
    id: 2,
    name: 'Jennifer Martinez',
    role: 'Home Seller - Bel Air',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: "Selling our family home was emotional, but Alexandra made the process seamless. She staged the property beautifully, marketed it perfectly, and got us 15% over asking price. Her professionalism is outstanding.",
    property: 'Sold for $8.7M',
  },
  {
    id: 3,
    name: 'David Chen',
    role: 'Investor - Hollywood Hills',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: "As a real estate investor, I need an agent who understands the market and can move quickly. Alexandra has helped me acquire five properties in the past two years, each one an excellent investment.",
    property: 'Multiple Transactions',
  },
  {
    id: 4,
    name: 'Robert & Lisa Thompson',
    role: 'Relocation - Pacific Palisades',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
    rating: 5,
    text: "Relocating from New York, we needed someone we could trust to represent us remotely. Alexandra provided virtual tours, detailed neighborhood insights, and handled everything flawlessly. We love our new Pacific Palisades home!",
    property: 'Purchased $5.8M Home',
  },
];

const Testimonials = () => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <svg
        key={index}
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={index < rating ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ));
  };

  return (
    <section className="testimonials-section section bg-navy">
      <div className="container">
        <div className="section-title">
          <h2>Client Success Stories</h2>
          <div className="divider"></div>
          <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
            Hear from the clients who have trusted me with their real estate journey
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="testimonial-card">
              <div className="testimonial-header">
                <div className="testimonial-avatar">
                  <img src={testimonial.image} alt={testimonial.name} />
                </div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <span className="testimonial-role">{testimonial.role}</span>
                </div>
              </div>
              
              <div className="stars">{renderStars(testimonial.rating)}</div>
              
              <blockquote className="testimonial-text">
                "{testimonial.text}"
              </blockquote>
              
              <div className="testimonial-property">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                {testimonial.property}
              </div>
            </article>
          ))}
        </div>

        <div className="testimonials-cta">
          <a href="#" className="btn btn-white">Read More Reviews</a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
