
import React, { useState, useEffect } from 'react';
import './Home.css'

function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({
    customers: 0,
    assets: 0,
    branches: 0,
    years: 0
  });

  const testimonials = [
    {
      id: 1,
      text: "SecureBank has completely transformed how I manage my finances. Their mobile app is incredibly intuitive!",
      author: "Sarah Johnson",
      role: "Business Owner"
    },
    {
      id: 2,
      text: "The customer service is exceptional. They helped me secure a mortgage when other banks turned me down.",
      author: "Michael Chen",
      role: "Home Buyer"
    },
    {
      id: 3,
      text: "Their investment solutions have helped grow my retirement fund by 35% in just two years.",
      author: "Robert Davis",
      role: "Retirement Planner"
    }
  ];

  const services = [
    {
      id: 1,
      title: "Investment Banking",
      description: "Professional investment advisory and portfolio management",
      features: ["Wealth Management", "Retirement Planning", "Tax Optimization"]
    },
    {
      id: 2,
      title: "Business Banking",
      description: "Comprehensive banking solutions for businesses of all sizes",
      features: ["Merchant Services", "Business Loans", "Payroll Processing"]
    },
    {
      id: 3,
      title: "International Banking",
      description: "Global banking solutions with competitive exchange rates",
      features: ["Foreign Accounts", "Wire Transfers", "Currency Exchange"]
    }
  ];

  const mobileFeatures = [
    { icon: "💰", title: "Quick Transfers" },
    { icon: "📊", title: "Spending Insights" },
    { icon: "🔔", title: "Smart Notifications" },
    { icon: "🎯", title: "Goal Tracking" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    // Animate counting stats
    const animateStats = () => {
      const duration = 2000;
      const steps = 60;
      const increment = (target, current) => (target - current) / steps;

      const interval = setInterval(() => {
        setStats(prev => ({
          customers: prev.customers < 500000 ? prev.customers + increment(500000, prev.customers) : 500000,
          assets: prev.assets < 50 ? prev.assets + increment(50, prev.assets) : 50,
          branches: prev.branches < 150 ? prev.branches + increment(150, prev.branches) : 150,
          years: prev.years < 25 ? prev.years + increment(25, prev.years) : 25
        }));
      }, duration / steps);

      setTimeout(() => clearInterval(interval), duration);
    };

    setTimeout(animateStats, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <div className="home-container">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title animate-fade-in">
              Your Financial Freedom Starts Here
            </h1>
            <p className="hero-subtitle animate-slide-up">
              Secure, reliable, and innovative banking solutions for your future
            </p>
            <div className="hero-buttons animate-fade-in-delay">
              <button className="btn-primary hover-glow">Open Account</button>
              <button className="btn-secondary hover-glow">Learn More</button>
            </div>
          </div>
          <div className="hero-image animate-float">
            <div className="bank-card hover-glow">
              <div className="card-chip"></div>
              <div className="card-number">**** **** **** 1234</div>
              <div className="card-info">
                <span>SecureBank</span>
                <span>PLATINUM</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <h2 className="section-title animate-slide-up">Our Banking Services</h2>
          <div className="features-grid stagger-animation">
            <div className="feature-card animate-card hover-glow">
              <div className="feature-icon">💳</div>
              <h3>Digital Banking</h3>
              <p>24/7 access to your accounts with our secure mobile app</p>
            </div>
            <div className="feature-card animate-card hover-glow">
              <div className="feature-icon">💰</div>
              <h3>Smart Savings</h3>
              <p>High-interest savings accounts with automatic deposits</p>
            </div>
            <div className="feature-card animate-card hover-glow">
              <div className="feature-icon">🏠</div>
              <h3>Home Loans</h3>
              <p>Competitive mortgage rates with flexible payment options</p>
            </div>
            <div className="feature-card animate-card hover-glow">
              <div className="feature-icon">🛡️</div>
              <h3>Secure Transactions</h3>
              <p>Advanced security for all your banking transactions</p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="services-section">
          <h2 className="section-title animate-slide-up">Premium Banking Solutions</h2>
          <div className="services-grid stagger-animation">
            {services.map((service) => (
              <div key={service.id} className="service-card animate-card">
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="service-features">
                    {service.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* Mobile App Section */}
        <section className="app-section">
          <h2 className="section-title animate-slide-up">Banking On The Go</h2>
          <div className="app-container">
            <div className="app-content">
              <h3 className="animate-slide-up">Your Bank in Your Pocket</h3>
              <p className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                Download our award-winning mobile app and manage your finances anytime, anywhere.
                Features include mobile check deposit, bill pay, investment tracking, and more.
              </p>
              <div className="app-badges animate-slide-up" style={{ animationDelay: '0.4s' }}>
                <div className="app-badge play-store">Google Play</div>
                <div className="app-badge app-store">App Store</div>
              </div>
            </div>
            <div className="mobile-preview animate-float">
              <div className="mobile-screen">
                <div className="mobile-header">
                  <h4>SecureBank Mobile</h4>
                  <p>Welcome back!</p>
                </div>
                <div className="mobile-content">
                  {mobileFeatures.map((feature, index) => (
                    <div key={index} className="mobile-item">
                      <div className="mobile-icon">{feature.icon}</div>
                      <span>{feature.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="security-section">
          <h2 className="section-title animate-slide-up">Bank-Level Security</h2>
          <div className="security-grid stagger-animation">
            <div className="security-card">
              <div className="security-icon">🔒</div>
              <h3>256-bit Encryption</h3>
              <p>Military-grade security for all transactions</p>
            </div>
            <div className="security-card">
              <div className="security-icon">👁️</div>
              <h3>Fraud Monitoring</h3>
              <p>24/7 real-time fraud detection</p>
            </div>
            <div className="security-card">
              <div className="security-icon">📱</div>
              <h3>Biometric Login</h3>
              <p>Secure access with fingerprint or face ID</p>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        <section className="testimonial-section">
          <h2 className="section-title animate-slide-up">What Our Clients Say</h2>
          <div className="testimonial-slider">
            <div
              className="testimonial-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-slide">
                  <div className="testimonial-avatar">
                    <div style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '2rem'
                    }}>
                      {testimonial.author.charAt(0)}
                    </div>
                  </div>
                  <p className="testimonial-text">"{testimonial.text}"</p>
                  <div className="testimonial-author">{testimonial.author}</div>
                  <div className="testimonial-role">{testimonial.role}</div>
                </div>
              ))}
            </div>
            <div className="testimonial-nav">
              {testimonials.map((_, index) => (
                <div
                  key={index}
                  className={`testimonial-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Start Your Journey?</h2>
            <p className="cta-text">
              Join over 500,000 customers who trust SecureBank with their financial future.
              Open an account today and get 3 months of premium features free!
            </p>
            <div className="cta-buttons">
              <button className="cta-button primary hover-glow">Open Account Now</button>
              <button className="cta-button secondary hover-glow">Schedule Consultation</button>
            </div>
          </div>
        </section>
        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-container stagger-animation">
            <div className="stat-item">
              <h3 className="stat-number">{Math.round(stats.customers).toLocaleString()}+</h3>
              <p className="stat-label">Happy Customers</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">${Math.round(stats.assets)}B+</h3>
              <p className="stat-label">Assets Managed</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">{Math.round(stats.branches)}+</h3>
              <p className="stat-label">Branch Locations</p>
            </div>
            <div className="stat-item">
              <h3 className="stat-number">{Math.round(stats.years)}+</h3>
              <p className="stat-label">Years of Trust</p>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}

export default Home;