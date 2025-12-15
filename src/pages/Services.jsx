import React from 'react';
import './Services.css'

function ServicesPage() {
  return (
    <div className="services-container">
      {/* Section 1: Hero Banner */}
      <section className="services-hero">
        <div className="services-hero-content">
          <h1>Comprehensive Banking Solutions</h1>
          <p>Tailored financial services to empower your personal and business growth with cutting-edge technology and expert guidance.</p>
        </div>
      </section>

      {/* Section 2: Main Banking Services */}
      <section className="main-services">
        <h2 className="section-title">Core Banking Services</h2>
        <div className="services-grid-main">
          <div className="service-card-main">
            <div className="service-icon-main">🏦</div>
            <h3>Personal Banking</h3>
            <p>Complete personal financial management with premium accounts and exclusive benefits.</p>
            <ul className="service-features-list">
              <li>Checking & Savings Accounts</li>
              <li>Personal Loans & Credit Lines</li>
              <li>Debit & Credit Cards</li>
              <li>Online & Mobile Banking</li>
              <li>24/7 Customer Support</li>
            </ul>
          </div>
          
          <div className="service-card-main">
            <div className="service-icon-main">💼</div>
            <h3>Business Banking</h3>
            <p>Comprehensive solutions for businesses of all sizes to manage and grow their operations.</p>
            <ul className="service-features-list">
              <li>Business Accounts</li>
              <li>Merchant Services</li>
              <li>Commercial Loans</li>
              <li>Payroll Processing</li>
              <li>Cash Management</li>
            </ul>
          </div>
          
          <div className="service-card-main">
            <div className="service-icon-main">📈</div>
            <h3>Investment Services</h3>
            <p>Professional investment management and advisory services for wealth growth.</p>
            <ul className="service-features-list">
              <li>Portfolio Management</li>
              <li>Retirement Planning</li>
              <li>Stock Trading</li>
              <li>Mutual Funds</li>
              <li>Tax Planning</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Digital Banking Suite */}
      <section className="digital-suite">
        <h2 className="section-title">Digital Banking Experience</h2>
        <p className="mission-text" style={{ textAlign: 'center' }}>
          Access your finances anytime, anywhere with our award-winning digital platform.
        </p>
        <div className="digital-features">
          <div className="digital-feature">
            <div className="security-icon">📱</div>
            <h4>Mobile Banking</h4>
            <p>Full banking capabilities on your smartphone with biometric login</p>
          </div>
          <div className="digital-feature">
            <div className="security-icon">💻</div>
            <h4>Online Portal</h4>
            <p>Comprehensive web platform with advanced financial tools</p>
          </div>
          <div className="digital-feature">
            <div className="security-icon">💳</div>
            <h4>Digital Wallet</h4>
            <p>Secure contactless payments with Apple Pay & Google Pay</p>
          </div>
          <div className="digital-feature">
            <div className="security-icon">🤖</div>
            <h4>AI Assistant</h4>
            <p>24/7 intelligent banking assistant for instant support</p>
          </div>
        </div>
      </section>

      {/* Section 4: Investment Services Detail */}
      <section className="investment-services">
        <h2 className="section-title">Investment & Wealth Management</h2>
        <div className="investment-cards">
          <div className="investment-card">
            <div className="investment-header">
              <h3>Standard Investment</h3>
              <p>For beginners and casual investors</p>
            </div>
            <div className="investment-content">
              <p>Start your investment journey with guided portfolios and educational resources.</p>
              <div className="investment-stats">
                <div className="stat-item">
                  <div className="stat-value">$1K+</div>
                  <div className="stat-label">Min Investment</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">0.5%</div>
                  <div className="stat-label">Management Fee</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="investment-card">
            <div className="investment-header">
              <h3>Premium Wealth</h3>
              <p>For experienced investors</p>
            </div>
            <div className="investment-content">
              <p>Advanced portfolio management with personalized investment strategies.</p>
              <div className="investment-stats">
                <div className="stat-item">
                  <div className="stat-value">$50K+</div>
                  <div className="stat-label">Min Investment</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">0.3%</div>
                  <div className="stat-label">Management Fee</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="investment-card">
            <div className="investment-header">
              <h3>Private Banking</h3>
              <p>For high-net-worth individuals</p>
            </div>
            <div className="investment-content">
              <p>Exclusive wealth management with dedicated relationship managers.</p>
              <div className="investment-stats">
                <div className="stat-item">
                  <div className="stat-value">$1M+</div>
                  <div className="stat-label">Min Investment</div>
                </div>
                <div className="stat-item">
                  <div className="stat-value">0.15%</div>
                  <div className="stat-label">Management Fee</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Business Banking Solutions */}
      <section className="business-services">
        <h2 className="section-title" style={{ color: 'white' }}>Business Solutions</h2>
        <div className="business-grid">
          <div className="business-item">
            <div className="security-icon">🏢</div>
            <h4>Startup Banking</h4>
            <p>Specialized accounts and funding solutions for new businesses</p>
          </div>
          <div className="business-item">
            <div className="security-icon">🏭</div>
            <h4>SME Banking</h4>
            <p>Comprehensive services for small and medium enterprises</p>
          </div>
          <div className="business-item">
            <div className="security-icon">🏛️</div>
            <h4>Corporate Banking</h4>
            <p>Advanced solutions for large corporations and institutions</p>
          </div>
          <div className="business-item">
            <div className="security-icon">🌐</div>
            <h4>International Trade</h4>
            <p>Global payment and trade finance solutions</p>
          </div>
        </div>
      </section>

      {/* Section 6: Loan Services */}
      <section className="loan-services">
        <h2 className="section-title">Loan Products</h2>
        <table className="loan-comparison">
          <thead>
            <tr>
              <th>Loan Type</th>
              <th>Interest Rate</th>
              <th>Maximum Amount</th>
              <th>Term</th>
              <th>Processing Time</th>
            </tr>
          </thead>
          <tbody>
            <tr className="highlight">
              <td>Home Mortgage</td>
              <td>3.5% - 5.5%</td>
              <td>$5,000,000</td>
              <td>15-30 years</td>
              <td>14-21 days</td>
            </tr>
            <tr>
              <td>Auto Loan</td>
              <td>4.2% - 6.8%</td>
              <td>$200,000</td>
              <td>2-7 years</td>
              <td>1-3 days</td>
            </tr>
            <tr>
              <td>Personal Loan</td>
              <td>6.5% - 12%</td>
              <td>$100,000</td>
              <td>1-5 years</td>
              <td>24 hours</td>
            </tr>
            <tr>
              <td>Business Loan</td>
              <td>5.8% - 9.5%</td>
              <td>$2,000,000</td>
              <td>1-10 years</td>
              <td>3-7 days</td>
            </tr>
            <tr>
              <td>Education Loan</td>
              <td>4.8% - 7.5%</td>
              <td>$500,000</td>
              <td>5-15 years</td>
              <td>7-14 days</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 7: International Services */}
      <section className="international-services">
        <h2 className="section-title">Global Banking Services</h2>
        <p className="mission-text" style={{ textAlign: 'center' }}>
          Banking without borders. Access your funds and make transactions worldwide.
        </p>
        <div className="world-map">
          <div className="map-point" style={{ top: '40%', left: '25%' }}></div>
          <div className="map-point" style={{ top: '35%', left: '50%' }}></div>
          <div className="map-point" style={{ top: '50%', left: '60%' }}></div>
          <div className="map-point" style={{ top: '65%', left: '75%' }}></div>
          <div className="map-point" style={{ top: '55%', left: '85%' }}></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '2rem', marginTop: '2rem' }}>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#1a2980' }}>50+</h3>
            <p>Countries Served</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#1a2980' }}>25+</h3>
            <p>Currencies Supported</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#1a2980' }}>24/7</h3>
            <p>Global Transfers</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ color: '#1a2980' }}>0.5%</h3>
            <p>Average FX Fee</p>
          </div>
        </div>
      </section>

      {/* Section 8: Wealth Management Tiers */}
      <section className="wealth-management">
        <h2 className="section-title">Wealth Management Tiers</h2>
        <div className="wealth-tiers">
          <div className="wealth-tier">
            <div className="tier-header">
              <h3 className="tier-name">Silver</h3>
              <div className="tier-minimum">$50K Minimum</div>
            </div>
            <ul className="tier-features">
              <li>Basic Investment Advisory</li>
              <li>Online Portfolio Access</li>
              <li>Quarterly Reviews</li>
              <li>Email Support</li>
            </ul>
          </div>
          
          <div className="wealth-tier">
            <div className="tier-header">
              <h3 className="tier-name">Gold</h3>
              <div className="tier-minimum">$250K Minimum</div>
            </div>
            <ul className="tier-features">
              <li>Dedicated Advisor</li>
              <li>Monthly Portfolio Reviews</li>
              <li>Tax Optimization</li>
              <li>Priority Support</li>
              <li>Retirement Planning</li>
            </ul>
          </div>
          
          <div className="wealth-tier">
            <div className="tier-header">
              <h3 className="tier-name">Platinum</h3>
              <div className="tier-minimum">$1M Minimum</div>
            </div>
            <ul className="tier-features">
              <li>Team of Specialists</li>
              <li>Weekly Strategy Sessions</li>
              <li>Estate Planning</li>
              <li>24/7 Concierge Service</li>
              <li>Alternative Investments</li>
              <li>Family Office Services</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 9: Security & Insurance */}
      <section className="security-services">
        <h2 className="section-title">Security & Insurance</h2>
        <div className="security-grid">
          <div className="security-card">
            <div className="security-icon">🔒</div>
            <h4>Fraud Protection</h4>
            <p>Advanced monitoring with 24/7 fraud detection and zero liability guarantee</p>
          </div>
          <div className="security-card">
            <div className="security-icon">🏥</div>
            <h4>Insurance Services</h4>
            <p>Life, health, and property insurance with competitive premiums</p>
          </div>
          <div className="security-card">
            <div className="security-icon">🛡️</div>
            <h4>Cybersecurity</h4>
            <p>Military-grade encryption and multi-factor authentication</p>
          </div>
          <div className="security-card">
            <div className="security-icon">📝</div>
            <h4>Legal Protection</h4>
            <p>Identity theft protection and legal assistance services</p>
          </div>
        </div>
      </section>

      {/* Section 10: How to Get Started */}
      <section className="get-started">
        <h2 className="section-title" style={{ color: 'white' }}>Get Started in 4 Easy Steps</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h4>Choose Your Service</h4>
            <p>Select from our range of banking products that match your needs</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h4>Submit Application</h4>
            <p>Complete our online application with required documents</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h4>Verification</h4>
            <p>Our team will verify your details within 24-48 hours</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h4>Account Activation</h4>
            <p>Access your new account and start banking immediately</p>
          </div>
        </div>
      </section>

      {/* Section 11: Contact CTA */}
      <section className="contact-cta">
        <h2 className="section-title">Ready to Begin?</h2>
        <p className="mission-text" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2rem' }}>
          Connect with our banking experts to find the perfect solution for your financial needs.
        </p>
        <div className="cta-buttons">
          <a href="#apply" className="cta-button primary">Open Account Now</a>
          <a href="#contact" className="cta-button">Schedule Consultation</a>
          <a href="#pricing" className="cta-button">View Pricing</a>
        </div>
      </section>
    </div>
  );
}

export default ServicesPage;