import React, { useState } from 'react';
import './Loans.css';

function LoanPage() {
  const [loanAmount, setLoanAmount] = useState(50000);
  const [loanTerm, setLoanTerm] = useState(5);
  const [interestRate, setInterestRate] = useState(5.5);
  const [activeFaq, setActiveFaq] = useState(null);

  const calculateMonthlyPayment = () => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    
    if (monthlyRate === 0) {
      return principal / numberOfPayments;
    }
    
    const monthlyPayment = principal * 
      (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    return monthlyPayment.toFixed(2);
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "What documents do I need to apply for a loan?",
      answer: "You'll need proof of identity (passport, driver's license), proof of income (pay stubs, tax returns), proof of residence, and details about the collateral if applicable."
    },
    {
      question: "How long does loan approval take?",
      answer: "Personal loans are typically approved within 24-48 hours. Home loans take 14-21 days, while business loans require 3-7 business days for processing."
    },
    {
      question: "What is the minimum credit score required?",
      answer: "We require a minimum credit score of 650 for personal loans, 680 for home loans, and 700 for business loans. Higher scores qualify for better interest rates."
    },
    {
      question: "Can I prepay my loan without penalty?",
      answer: "Yes, all our loans allow for early repayment without any prepayment penalties. You can pay off your loan anytime to save on interest."
    },
    {
      question: "What happens if I miss a payment?",
      answer: "We offer a 15-day grace period. After that, a late fee may apply. We recommend contacting our support team immediately if you anticipate payment issues."
    }
  ];

  return (
    <div className="loan-container">
      {/* Section 1: Hero Banner */}
      <section className="loan-hero">
        <div className="loan-hero-content">
          <h1>Flexible Loan Solutions for Every Need</h1>
          <p>From dream homes to business growth, get the financing you need with competitive rates and flexible terms.</p>
        </div>
      </section>

      {/* Section 2: Loan Calculator */}
      <section className="loan-calculator">
        <h2 className="section-title">Loan Calculator</h2>
        <p className="mission-text" style={{ textAlign: 'center' }}>
          Estimate your monthly payments and find the perfect loan for your needs.
        </p>
        
        <div className="calculator-container">
          <div className="calc-input-group">
            <label>Loan Amount</label>
            <input 
              type="range" 
              min="1000" 
              max="1000000" 
              step="1000" 
              value={loanAmount}
              onChange={(e) => setLoanAmount(parseInt(e.target.value))}
              className="calc-range"
            />
            <div className="calc-values">
              <span>$1,000</span>
              <span>${loanAmount.toLocaleString()}</span>
              <span>$1,000,000</span>
            </div>
          </div>
          
          <div className="calc-input-group">
            <label>Loan Term (Years)</label>
            <input 
              type="range" 
              min="1" 
              max="30" 
              value={loanTerm}
              onChange={(e) => setLoanTerm(parseInt(e.target.value))}
              className="calc-range"
            />
            <div className="calc-values">
              <span>1 Year</span>
              <span>{loanTerm} Years</span>
              <span>30 Years</span>
            </div>
          </div>
          
          <div className="calc-input-group">
            <label>Interest Rate (%)</label>
            <input 
              type="range" 
              min="2" 
              max="15" 
              step="0.1" 
              value={interestRate}
              onChange={(e) => setInterestRate(parseFloat(e.target.value))}
              className="calc-range"
            />
            <div className="calc-values">
              <span>2%</span>
              <span>{interestRate}%</span>
              <span>15%</span>
            </div>
          </div>
          
          <div className="calc-result">
            <h3>Estimated Monthly Payment</h3>
            <div className="monthly-payment">${calculateMonthlyPayment()}</div>
            <p>Total Payment: ${(calculateMonthlyPayment() * loanTerm * 12).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
            <p>Total Interest: ${((calculateMonthlyPayment() * loanTerm * 12) - loanAmount).toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</p>
          </div>
        </div>
      </section>

      {/* Section 3: Loan Types */}
      <section className="loan-types">
        <h2 className="section-title">Our Loan Products</h2>
        <div className="loan-types-grid">
          <div className="loan-type-card featured">
            <div className="loan-icon">🏠</div>
            <h3>Home Mortgage</h3>
            <div className="loan-rate">3.5% - 5.5% APR</div>
            <p>Buy your dream home with flexible mortgage options</p>
            <ul className="loan-features">
              <li>Up to $5M loan amount</li>
              <li>15-30 year terms</li>
              <li>Low down payment options</li>
              <li>Fixed & adjustable rates</li>
            </ul>
          </div>
          
          <div className="loan-type-card">
            <div className="loan-icon">🚗</div>
            <h3>Auto Loan</h3>
            <div className="loan-rate">4.2% - 6.8% APR</div>
            <p>Finance your new or used vehicle</p>
            <ul className="loan-features">
              <li>Up to $200,000</li>
              <li>2-7 year terms</li>
              <li>New & used vehicles</li>
              <li>Quick approval</li>
            </ul>
          </div>
          
          <div className="loan-type-card">
            <div className="loan-icon">💼</div>
            <h3>Personal Loan</h3>
            <div className="loan-rate">6.5% - 12% APR</div>
            <p>For personal expenses, debt consolidation, or emergencies</p>
            <ul className="loan-features">
              <li>Up to $100,000</li>
              <li>1-5 year terms</li>
              <li>No collateral required</li>
              <li>Fast funding</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 4: Home Loan Specials */}
      <section className="home-loans">
        <h2 className="section-title" style={{ color: 'white' }}>Special Home Loan Programs</h2>
        <div className="home-loan-options">
          <div className="home-option">
            <div className="option-title">First-Time Homebuyer</div>
            <p>Special programs with low down payment and reduced fees for first-time buyers</p>
          </div>
          <div className="home-option">
            <div className="option-title">Jumbo Loans</div>
            <p>High-value mortgages for luxury properties with competitive jumbo rates</p>
          </div>
          <div className="home-option">
            <div className="option-title">VA Loans</div>
            <p>Exclusive benefits and zero down payment for veterans and military</p>
          </div>
          <div className="home-option">
            <div className="option-title">Refinance</div>
            <p>Lower your rate or cash out equity with our refinance options</p>
          </div>
        </div>
      </section>

      {/* Section 5: Business Loans */}
      <section className="business-loans">
        <h2 className="section-title">Business Financing Solutions</h2>
        <table className="loan-comparison-table">
          <thead>
            <tr>
              <th>Loan Type</th>
              <th>Amount</th>
              <th>Term</th>
              <th>Rate</th>
              <th>Best For</th>
            </tr>
          </thead>
          <tbody>
            <tr className="highlight-row">
              <td>Startup Loan</td>
              <td>$10K - $100K</td>
              <td>1-5 years</td>
              <td>7.5% - 12%</td>
              <td>New businesses</td>
            </tr>
            <tr>
              <td>Working Capital</td>
              <td>$50K - $500K</td>
              <td>6 months - 3 years</td>
              <td>6.8% - 9.5%</td>
              <td>Daily operations</td>
            </tr>
            <tr>
              <td>Equipment Financing</td>
              <td>$25K - $2M</td>
              <td>2-7 years</td>
              <td>5.9% - 8.5%</td>
              <td>Machinery & equipment</td>
            </tr>
            <tr>
              <td>Commercial Real Estate</td>
              <td>$100K - $10M</td>
              <td>5-25 years</td>
              <td>4.8% - 7.2%</td>
              <td>Property purchase</td>
            </tr>
            <tr>
              <td>SBA Loan</td>
              <td>$50K - $5M</td>
              <td>5-25 years</td>
              <td>5.5% - 8.0%</td>
              <td>Government-backed</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Section 6: Eligibility Checker */}
      <section className="eligibility-checker">
        <h2 className="section-title">Check Your Eligibility</h2>
        <div className="eligibility-form">
          <div className="form-group">
            <label>Annual Income</label>
            <select>
              <option>Less than $30,000</option>
              <option>$30,000 - $50,000</option>
              <option>$50,000 - $75,000</option>
              <option>$75,000 - $100,000</option>
              <option>More than $100,000</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Employment Status</label>
            <select>
              <option>Employed Full-time</option>
              <option>Employed Part-time</option>
              <option>Self-Employed</option>
              <option>Retired</option>
              <option>Student</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Credit Score Range</label>
            <select>
              <option>Excellent (750+)</option>
              <option>Good (700-749)</option>
              <option>Fair (650-699)</option>
              <option>Poor (600-649)</option>
              <option>Below 600</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Loan Purpose</label>
            <select>
              <option>Home Purchase</option>
              <option>Auto Purchase</option>
              <option>Debt Consolidation</option>
              <option>Business Expansion</option>
              <option>Education</option>
            </select>
          </div>
          
          <div className="eligibility-result">
            <h3>You May Qualify For:</h3>
            <p>Based on typical criteria, you may be eligible for loans up to <strong>$250,000</strong> with rates starting from <strong>4.5% APR</strong>.</p>
          </div>
        </div>
      </section>

      {/* Section 7: Required Documentation */}
      <section className="documentation">
        <h2 className="section-title">Required Documentation</h2>
        <div className="doc-list">
          <div className="doc-item">
            <div className="doc-icon">📋</div>
            <h4>Identity Proof</h4>
            <p>Passport, Driver's License, or Government ID</p>
          </div>
          <div className="doc-item">
            <div className="doc-icon">💰</div>
            <h4>Income Proof</h4>
            <p>Pay stubs, Tax returns, Bank statements</p>
          </div>
          <div className="doc-item">
            <div className="doc-icon">🏡</div>
            <h4>Asset Proof</h4>
            <p>Property deeds, Investment statements</p>
          </div>
          <div className="doc-item">
            <div className="doc-icon">📊</div>
            <h4>Credit History</h4>
            <p>Credit report, Existing loan details</p>
          </div>
        </div>
      </section>

      {/* Section 8: Application Process */}
      <section className="application-process">
        <h2 className="section-title" style={{ color: 'white' }}>Simple Application Process</h2>
        <div className="process-steps">
          <div className="process-step">
            <div className="step-number">1</div>
            <h4>Apply Online</h4>
            <p>Complete our simple application form in 10 minutes</p>
          </div>
          <div className="process-step">
            <div className="step-number">2</div>
            <h4>Submit Documents</h4>
            <p>Upload required documents through our secure portal</p>
          </div>
          <div className="process-step">
            <div className="step-number">3</div>
            <h4>Get Approved</h4>
            <p>Receive loan approval within 24-48 hours</p>
          </div>
          <div className="process-step">
            <div className="step-number">4</div>
            <h4>Receive Funds</h4>
            <p>Get your money deposited directly to your account</p>
          </div>
        </div>
      </section>

      {/* Section 9: Customer Testimonials */}
      <section className="loan-testimonials">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <div className="testimonial-header">
              <div className="testimonial-avatar">MJ</div>
              <div>
                <h4>Michael Johnson</h4>
                <p>Home Loan Customer</p>
              </div>
            </div>
            <div className="testimonial-content">
              "The home loan process was seamless. I got a great rate and the team guided me through every step. Highly recommended!"
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-header">
              <div className="testimonial-avatar">SC</div>
              <div>
                <h4>Sarah Chen</h4>
                <p>Business Loan Customer</p>
              </div>
            </div>
            <div className="testimonial-content">
              "The business expansion loan helped us open two new locations. The terms were perfect for our growing company."
            </div>
          </div>
          
          <div className="testimonial-card">
            <div className="testimonial-header">
              <div className="testimonial-avatar">RD</div>
              <div>
                <h4>Robert Davis</h4>
                <p>Auto Loan Customer</p>
              </div>
            </div>
            <div className="testimonial-content">
              "I got pre-approved for my car loan before visiting the dealership. Made the whole car buying experience stress-free!"
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: FAQ */}
      <section className="faq-section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`faq-item ${activeFaq === index ? 'active' : ''}`}
              onClick={() => toggleFaq(index)}
            >
              <div className="faq-question">
                {faq.question}
                <span>{activeFaq === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 11: CTA */}
      <section className="loan-cta">
        <h2 className="section-title">Ready to Get Started?</h2>
        <p className="mission-text" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 2rem' }}>
          Apply for your loan today and get a decision within 24 hours. Our loan experts are ready to help you find the perfect financing solution.
        </p>
        <div className="cta-buttons">
          <a href="#apply" className="cta-button primary">Apply Now</a>
          <a href="#contact" className="cta-button">Talk to Loan Officer</a>
          <a href="#rates" className="cta-button">View Current Rates</a>
        </div>
      </section>
    </div>
  );
}

export default LoanPage;