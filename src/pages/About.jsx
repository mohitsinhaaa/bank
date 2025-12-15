import React from 'react';
import './About.css';

function AboutPage() {
  return (
    <div className="about-container">
      {/* Section 1: Mission & Vision */}
      <section className="mission-section">
        <div className="mission-content">
          <h2 className="mission-title">Our Mission & Vision</h2>
          <p className="mission-statement">
            To empower individuals and businesses with innovative financial solutions 
            that foster growth, security, and prosperity for all.
          </p>
          <p className="mission-text">
            Founded in 1999, SecureBank has been at the forefront of financial innovation. 
            Our vision is to create a world where everyone has access to secure, transparent, 
            and empowering banking services that help them achieve their dreams.
          </p>
        </div>
      </section>

      {/* Section 2: Our History */}
      <section className="history-section">
        <h2 className="section-title">Our Journey Through Time</h2>
        <div className="history-timeline">
          <div className="timeline-item">
            <div className="timeline-year">1999</div>
            <div className="timeline-content">
              <h3>Founding Years</h3>
              <p>SecureBank was founded with a single branch in New York, focusing on personalized banking services.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-year">2005</div>
            <div className="timeline-content">
              <h3>Digital Transformation</h3>
              <p>Launched our first online banking platform, revolutionizing customer access to financial services.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-year">2012</div>
            <div className="timeline-content">
              <h3>Global Expansion</h3>
              <p>Expanded operations to Europe and Asia, establishing 50+ international branches.</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="timeline-year">2020</div>
            <div className="timeline-content">
              <h3>Innovation Era</h3>
              <p>Introduced AI-powered banking solutions and blockchain security systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Leadership Team */}
      <section className="leadership-section">
        <h2 className="section-title">Meet Our Leadership</h2>
        <div className="leadership-grid">
          <div className="leader-card">
            <div className="leader-image">
              <span>JD</span>
            </div>
            <div className="leader-info">
              <h3 className="leader-name">James Donovan</h3>
              <div className="leader-position">CEO & Chairman</div>
              <p className="leader-bio">
                25+ years in banking leadership. Former President of Global Banking at Morgan Chase.
              </p>
            </div>
          </div>
          <div className="leader-card">
            <div className="leader-image">
              <span>SR</span>
            </div>
            <div className="leader-info">
              <h3 className="leader-name">Sarah Rodriguez</h3>
              <div className="leader-position">Chief Operations Officer</div>
              <p className="leader-bio">
                Technology and operations expert with 20 years of experience in financial services.
              </p>
            </div>
          </div>
          <div className="leader-card">
            <div className="leader-image">
              <span>MC</span>
            </div>
            <div className="leader-info">
              <h3 className="leader-name">Michael Chen</h3>
              <div className="leader-position">Chief Financial Officer</div>
              <p className="leader-bio">
                CPA with 18 years in corporate finance and strategic financial planning.
              </p>
            </div>
          </div>
          <div className="leader-card">
            <div className="leader-image">
              <span>EP</span>
            </div>
            <div className="leader-info">
              <h3 className="leader-name">Elena Petrova</h3>
              <div className="leader-position">Chief Technology Officer</div>
              <p className="leader-bio">
                Fintech pioneer specializing in blockchain and cybersecurity solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Core Values */}
      <section className="values-section">
        <h2 className="section-title">Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">✓</div>
            <h3>Integrity</h3>
            <p>We maintain the highest ethical standards in all our operations and decisions.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">❤️</div>
            <h3>Customer Focus</h3>
            <p>Our customers' success is our success. We prioritize their needs above all.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">⚡</div>
            <h3>Innovation</h3>
            <p>Constantly evolving to provide cutting-edge financial solutions.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🤝</div>
            <h3>Collaboration</h3>
            <p>Working together with transparency and mutual respect.</p>
          </div>
        </div>
      </section>

      {/* Section 5: Global Presence */}
      <section className="global-section">
        <h2 className="section-title">Global Reach</h2>
        <p className="mission-text" style={{ textAlign: 'center' }}>
          Serving customers in 50+ countries across 6 continents with 150+ branch locations.
        </p>
        <div className="global-map">
          <div className="map-marker"></div>
          <div className="map-marker"></div>
          <div className="map-marker"></div>
          <div className="map-marker"></div>
          <div className="map-marker"></div>
        </div>
      </section>

      {/* Section 6: Awards & Recognition */}
      <section className="awards-section">
        <h2 className="section-title" style={{ color: 'white' }}>Awards & Recognition</h2>
        <div className="awards-grid">
          <div className="award-item">
            <div className="award-year">2023</div>
            <div className="award-title">Best Digital Bank</div>
            <div className="award-organization">Global Finance</div>
          </div>
          <div className="award-item">
            <div className="award-year">2022</div>
            <div className="award-title">Excellence in Security</div>
            <div className="award-organization">Banking Technology Awards</div>
          </div>
          <div className="award-item">
            <div className="award-year">2021</div>
            <div className="award-title">Customer Service Award</div>
            <div className="award-organization">JD Power</div>
          </div>
          <div className="award-item">
            <div className="award-year">2020</div>
            <div className="award-title">Most Innovative Bank</div>
            <div className="award-organization">FinTech Awards</div>
          </div>
        </div>
      </section>

      {/* Section 7: Corporate Social Responsibility */}
      <section className="csr-section">
        <h2 className="section-title">Corporate Responsibility</h2>
        <div className="csr-grid">
          <div className="csr-card">
            <div className="csr-image">
              <span>🌱</span>
            </div>
            <div className="csr-content">
              <h3>Environmental Sustainability</h3>
              <p>
                Committed to achieving carbon neutrality by 2030. 
                We've invested $50M in green energy projects and sustainable infrastructure.
              </p>
            </div>
          </div>
          <div className="csr-card">
            <div className="csr-image">
              <span>🏫</span>
            </div>
            <div className="csr-content">
              <h3>Community Development</h3>
              <p>
                Supporting financial literacy programs in 100+ schools and 
                providing microloans to small businesses in developing regions.
              </p>
            </div>
          </div>
          <div className="csr-card">
            <div className="csr-image">
              <span>👥</span>
            </div>
            <div className="csr-content">
              <h3>Employee Wellbeing</h3>
              <p>
                Promoting diversity, equity, and inclusion with 45% female leadership 
                and comprehensive employee support programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Technology & Innovation */}
      <section className="tech-section">
        <h2 className="section-title">Technology Stack</h2>
        <p className="mission-text" style={{ textAlign: 'center' }}>
          Leveraging cutting-edge technology to provide secure and innovative banking solutions.
        </p>
        <div className="tech-stack">
          <div className="tech-item">Blockchain Security</div>
          <div className="tech-item">AI & Machine Learning</div>
          <div className="tech-item">Cloud Infrastructure</div>
          <div className="tech-item">Biometric Authentication</div>
          <div className="tech-item">Open Banking API</div>
          <div className="tech-item">Quantum Encryption</div>
        </div>
      </section>

      {/* Section 9: Careers */}
      <section className="careers-section">
        <h2 className="section-title">Join Our Team</h2>
        <p className="mission-text" style={{ textAlign: 'center' }}>
          We're always looking for talented individuals who share our passion for innovation and excellence.
        </p>
        <div className="career-opportunities">
          <div className="career-card">
            <h3>Senior Software Engineer</h3>
            <p className="career-details">
              Develop next-generation banking solutions using cutting-edge technologies.
            </p>
            <div className="career-tags">
              <span className="career-tag">Full-time</span>
              <span className="career-tag">Remote</span>
              <span className="career-tag">Senior</span>
            </div>
            <a href="#apply" className="career-apply">Apply Now</a>
          </div>
          <div className="career-card">
            <h3>Financial Analyst</h3>
            <p className="career-details">
              Analyze market trends and provide strategic financial insights.
            </p>
            <div className="career-tags">
              <span className="career-tag">Full-time</span>
              <span className="career-tag">New York</span>
              <span className="career-tag">Mid-level</span>
            </div>
            <a href="#apply" className="career-apply">Apply Now</a>
          </div>
          <div className="career-card">
            <h3>Customer Success Manager</h3>
            <p className="career-details">
              Ensure exceptional customer experiences and build lasting relationships.
            </p>
            <div className="career-tags">
              <span className="career-tag">Full-time</span>
              <span className="career-tag">Hybrid</span>
              <span className="career-tag">Mid-level</span>
            </div>
            <a href="#apply" className="career-apply">Apply Now</a>
          </div>
        </div>
      </section>

      {/* Section 10: Contact Information */}
      <section className="contact-section">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-details">
                <h4>Headquarters</h4>
                <p>123 Financial District, New York, NY 10005</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📞</div>
              <div className="contact-details">
                <h4>Contact Number</h4>
                <p>+1 (800) 123-4567 (24/7 Support)</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">✉️</div>
              <div className="contact-details">
                <h4>Email Address</h4>
                <p>corporate@securebank.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🕒</div>
              <div className="contact-details">
                <h4>Business Hours</h4>
                <p>Mon-Fri: 9AM-6PM EST<br/>Sat: 10AM-4PM EST</p>
              </div>
            </div>
          </div>
          <div className="contact-info">
            <h3 style={{ color: '#1a2980', marginBottom: '1.5rem' }}>Media & Investor Relations</h3>
            <div className="contact-item">
              <div className="contact-icon">📰</div>
              <div className="contact-details">
                <h4>Press Inquiries</h4>
                <p>press@securebank.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">📈</div>
              <div className="contact-details">
                <h4>Investor Relations</h4>
                <p>investors@securebank.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🤝</div>
              <div className="contact-details">
                <h4>Partnerships</h4>
                <p>partnerships@securebank.com</p>
              </div>
            </div>
            <div className="contact-item">
              <div className="contact-icon">🏛️</div>
              <div className="contact-details">
                <h4>Regulatory Affairs</h4>
                <p>compliance@securebank.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;