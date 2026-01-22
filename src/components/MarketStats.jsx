import './MarketStats.css';

const marketData = {
  lastUpdated: 'January 2026',
  stats: [
    {
      label: 'Median Home Price',
      value: '$3.2M',
      change: '+8.5%',
      trend: 'up',
      description: 'Year over year',
    },
    {
      label: 'Avg Days on Market',
      value: '28',
      change: '-12%',
      trend: 'up',
      description: 'Faster than last year',
    },
    {
      label: 'Homes Sold This Month',
      value: '156',
      change: '+15%',
      trend: 'up',
      description: 'Compared to last month',
    },
    {
      label: 'Active Listings',
      value: '342',
      change: '-5%',
      trend: 'down',
      description: 'Lower inventory',
    },
  ],
  recentSales: [
    { area: 'Beverly Hills', avgPrice: '$8.5M', change: '+12%' },
    { area: 'Bel Air', avgPrice: '$12.2M', change: '+9%' },
    { area: 'Hollywood Hills', avgPrice: '$4.8M', change: '+7%' },
    { area: 'Malibu', avgPrice: '$6.9M', change: '+15%' },
  ],
};

const MarketStats = () => {
  return (
    <section className="market-stats-section section">
      <div className="container">
        <div className="section-title">
          <h2>Market Insights</h2>
          <div className="divider"></div>
          <p>Stay informed with the latest real estate market trends and statistics</p>
        </div>

        <div className="market-stats-grid">
          {marketData.stats.map((stat, index) => (
            <div key={index} className="market-stat-card">
              <span className="market-stat-label">{stat.label}</span>
              <div className="market-stat-value-row">
                <span className="market-stat-value">{stat.value}</span>
                <span className={`market-stat-change ${stat.trend}`}>
                  {stat.trend === 'up' ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m18 15-6-6-6 6"/>
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  )}
                  {stat.change}
                </span>
              </div>
              <span className="market-stat-description">{stat.description}</span>
            </div>
          ))}
        </div>

        <div className="market-table-container">
          <h3>Average Prices by Area</h3>
          <table className="market-table">
            <thead>
              <tr>
                <th>Neighborhood</th>
                <th>Avg. Price</th>
                <th>YoY Change</th>
              </tr>
            </thead>
            <tbody>
              {marketData.recentSales.map((sale, index) => (
                <tr key={index}>
                  <td>{sale.area}</td>
                  <td className="price">{sale.avgPrice}</td>
                  <td className="change positive">{sale.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="market-disclaimer">
            Data last updated: {marketData.lastUpdated}. Source: Local MLS.
          </p>
        </div>

        <div className="market-cta">
          <a href="#" className="btn btn-primary">Request Full Market Report</a>
        </div>
      </div>
    </section>
  );
};

export default MarketStats;
