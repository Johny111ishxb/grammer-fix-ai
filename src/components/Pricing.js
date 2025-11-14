import React from 'react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  return (
    <div className="main-content">
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ fontSize: '36px', marginBottom: '20px' }}>Choose Your Plan</h1>
        <p style={{ fontSize: '18px', color: '#666' }}>Get unlimited grammar checking with our Pro plan</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '30px',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        {/* Free Plan */}
        <div style={{
          border: '2px solid var(--primary)',
          padding: '30px',
          borderRadius: '12px',
          backgroundColor: 'var(--secondary)'
        }}>
          <h3 style={{ fontSize: '24px', marginBottom: '15px' }}>Free</h3>
          <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>$0</div>
          <ul style={{ listStyle: 'none', marginBottom: '30px' }}>
            <li style={{ marginBottom: '10px' }}>✓ 2,000 letters per check</li>
            <li style={{ marginBottom: '10px' }}>✓ 50,000 letters per month</li>
            <li style={{ marginBottom: '10px' }}>✓ Basic grammar checking</li>
          </ul>
          <Link to="/signup" className="btn btn-large" style={{ width: '100%', textAlign: 'center' }}>
            Get Started
          </Link>
        </div>

        {/* Pro Plan */}
        <div style={{
          border: '2px solid var(--accent)',
          padding: '30px',
          borderRadius: '12px',
          backgroundColor: 'var(--secondary)',
          boxShadow: 'var(--shadow)'
        }}>
          <h3 style={{ fontSize: '24px', marginBottom: '15px', color: 'var(--accent)' }}>Pro</h3>
          <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>
            $5<span style={{ fontSize: '16px', fontWeight: 'normal' }}>/month</span>
          </div>
          <ul style={{ listStyle: 'none', marginBottom: '30px' }}>
            <li style={{ marginBottom: '10px' }}>✓ Unlimited letters per check</li>
            <li style={{ marginBottom: '10px' }}>✓ Unlimited monthly usage</li>
            <li style={{ marginBottom: '10px' }}>✓ Advanced grammar checking</li>
            <li style={{ marginBottom: '10px' }}>✓ Priority support</li>
          </ul>
          <Link to="/billing" className="btn btn-primary btn-large" style={{ width: '100%', textAlign: 'center' }}>
            Get Pro
          </Link>
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>
          Secure payment powered by Gumroad • 30-day money-back guarantee
        </p>
      </div>
    </div>
  );
};

export default Pricing;
