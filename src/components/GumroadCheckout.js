import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { Check, Crown } from 'lucide-react';

const GumroadCheckout = () => {
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [validCoupon, setValidCoupon] = useState(false);
  const { currentUser, userProfile } = useAuth();
  const navigate = useNavigate();

  // Sample discount coupons
  const coupons = {
    'SAVE20': 20,
    'EARLY50': 50,
    'STUDENT': 30,
    'WELCOME10': 10
  };

  useEffect(() => {
    // Check if user just completed payment (from URL parameter)
    const urlParams = new URLSearchParams(window.location.search);
    const success = urlParams.get('success');
    const sessionId = urlParams.get('session_id');
    
    if (success === 'true' && sessionId) {
      handleSuccessfulPayment();
    }
  }, []);

  const handleCouponCheck = () => {
    const upperCoupon = couponCode.toUpperCase();
    if (coupons[upperCoupon]) {
      setDiscount(coupons[upperCoupon]);
      setValidCoupon(true);
    } else {
      setDiscount(0);
      setValidCoupon(false);
      alert('Invalid coupon code');
    }
  };

  const calculateDiscountedPrice = (originalPrice) => {
    return originalPrice - (originalPrice * discount / 100);
  };

  const handleSuccessfulPayment = async () => {
    try {
      setLoading(true);
      
      // Update user to Pro status in Firebase
      if (currentUser) {
        const userRef = doc(db, 'users', currentUser.uid);
        await updateDoc(userRef, {
          isPro: true,
          upgradedAt: new Date(),
          plan: 'monthly'
        });
        
        // Clear URL parameters and redirect to main app
        window.history.replaceState({}, document.title, "/");
        navigate('/', { replace: true });
        
        alert('🎉 Welcome to GrammarFix AI Pro! You now have unlimited access.');
      }
    } catch (error) {
      console.error('Error updating user status:', error);
      alert('Payment successful but there was an error updating your account. Please contact support.');
    } finally {
      setLoading(false);
    }
  };

  const handleGumroadCheckout = (plan) => {
    if (!currentUser) {
      alert('Please sign in first to purchase Pro plan');
      navigate('/signup');
      return;
    }

    setLoading(true);
    
    // TODO: Replace with your actual Gumroad product URLs after creating products
    const gumroadUrls = {
      monthly: 'https://YOUR_GUMROAD_USERNAME.gumroad.com/l/grammarfix-monthly',
      yearly: 'https://YOUR_GUMROAD_USERNAME.gumroad.com/l/grammarfix-yearly'
    };

    // Add user email and discount to the URL
    let checkoutUrl = gumroadUrls[plan];
    const params = new URLSearchParams({
      email: currentUser.email,
      success_url: `${window.location.origin}/billing?success=true&session_id=gram_${Date.now()}`,
      cancel_url: `${window.location.origin}/billing`
    });

    if (validCoupon && discount > 0) {
      params.append('discount_code', couponCode.toUpperCase());
    }

    checkoutUrl += '?' + params.toString();
    
    // Redirect to Gumroad checkout
    window.location.href = checkoutUrl;
  };

  if (userProfile?.isPro) {
    return (
      <div className="main-content">
        <div className="pro-status-container">
          <div className="pro-badge">
            <Crown size={40} />
            <h2>You're a Pro User!</h2>
            <p>Enjoy unlimited grammar checking and all premium features.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="billing-container">
        <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
          Upgrade to GrammarFix AI Pro
        </h1>

        <div className="pricing-grid">
          {/* Monthly Plan */}
          <div className="pricing-card">
            <div className="plan-header">
              <h3>Monthly Plan</h3>
              <div className="price">
                {discount > 0 ? (
                  <>
                    <span className="original-price">${5}</span>
                    <span className="discounted-price">${calculateDiscountedPrice(5).toFixed(2)}</span>
                  </>
                ) : (
                  <span className="current-price">$5</span>
                )}
                <span className="period">/month</span>
              </div>
            </div>
            
            <ul className="features-list">
              <li><Check size={16} /> Unlimited grammar checks</li>
              <li><Check size={16} /> No word/letter limits</li>
              <li><Check size={16} /> Priority support</li>
              <li><Check size={16} /> Advanced AI corrections</li>
            </ul>

            <button 
              className="btn btn-primary btn-large checkout-btn"
              onClick={() => handleGumroadCheckout('monthly')}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Choose Monthly'}
            </button>
          </div>

          {/* Yearly Plan */}
          <div className="pricing-card featured">
            <div className="popular-badge">Most Popular</div>
            <div className="plan-header">
              <h3>Yearly Plan</h3>
              <div className="price">
                {discount > 0 ? (
                  <>
                    <span className="original-price">${50}</span>
                    <span className="discounted-price">${calculateDiscountedPrice(50).toFixed(2)}</span>
                  </>
                ) : (
                  <span className="current-price">$50</span>
                )}
                <span className="period">/year</span>
              </div>
              <div className="savings">Save $10 per year!</div>
            </div>
            
            <ul className="features-list">
              <li><Check size={16} /> Everything in Monthly</li>
              <li><Check size={16} /> 2 months FREE</li>
              <li><Check size={16} /> Priority support</li>
              <li><Check size={16} /> Advanced AI corrections</li>
            </ul>

            <button 
              className="btn btn-primary btn-large checkout-btn"
              onClick={() => handleGumroadCheckout('yearly')}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Choose Yearly'}
            </button>
          </div>
        </div>

        {/* Coupon Section */}
        <div className="coupon-section">
          <h3>Have a discount code?</h3>
          <div className="coupon-input-group">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="coupon-input"
            />
            <button 
              className="btn coupon-btn" 
              onClick={handleCouponCheck}
            >
              Apply
            </button>
          </div>
          {validCoupon && (
            <div className="coupon-success">
              ✅ Coupon applied! {discount}% discount
            </div>
          )}
          
          <div className="sample-coupons">
            <p><strong>Try these codes:</strong> SAVE20, EARLY50, STUDENT, WELCOME10</p>
          </div>
        </div>

        <div className="secure-payment-note">
          <p>🔒 Secure payment powered by Gumroad</p>
          <p>30-day money-back guarantee</p>
        </div>
      </div>
    </div>
  );
};

export default GumroadCheckout;
