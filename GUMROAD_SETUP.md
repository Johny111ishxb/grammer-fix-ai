# 🔥 Gumroad Setup Guide for GrammarFix AI

## Step 1: Create Gumroad Account
1. Go to [gumroad.com](https://gumroad.com)
2. Click "Start selling" and create account
3. Complete your profile and payment details

## Step 2: Create Products

### Monthly Plan Product:
- **Title**: `GrammarFix AI Pro - Monthly Subscription`
- **Price**: `$5.00`
- **Type**: Digital Product
- **Description**: 
```
🔥 GrammarFix AI Pro Monthly Subscription

✅ Unlimited grammar checks
✅ No word/letter limits  
✅ Advanced AI corrections
✅ Priority support
✅ Dark/Light theme
✅ Copy corrected text feature

Transform your writing with professional AI-powered grammar checking.
Perfect for students, writers, and professionals.

30-day money-back guarantee included!
```

### Yearly Plan Product:
- **Title**: `GrammarFix AI Pro - Yearly Subscription (Save $10!)`
- **Price**: `$50.00`
- **Type**: Digital Product
- **Description**:
```
🔥 GrammarFix AI Pro Yearly Subscription - BEST VALUE!

💰 Save $10 per year (2 months FREE!)

✅ Everything in Monthly Plan:
✅ Unlimited grammar checks
✅ No word/letter limits
✅ Advanced AI corrections
✅ Priority support
✅ Dark/Light theme
✅ Copy corrected text feature

Perfect for regular users - get the best value!

30-day money-back guarantee included!
```

## Step 3: Configure Product Settings

### For Both Products:
1. **Checkout Settings**:
   - ✅ Enable "Collect customer email"
   - ✅ Enable "Allow discount codes"
   - ✅ Set "Thank you page" to: `https://yourdomain.com/billing?success=true`

2. **Content**: Upload a simple text file with instructions:
```
Welcome to GrammarFix AI Pro!

Your subscription is now active. 

To access your Pro features:
1. Return to https://yourdomain.com
2. Sign in with your account
3. Enjoy unlimited grammar checking!

Support: your-email@domain.com
```

## Step 4: Create Discount Codes

In each product's settings, create these discount codes:
- **SAVE20**: 20% off
- **EARLY50**: 50% off  
- **STUDENT**: 30% off
- **WELCOME10**: 10% off

## Step 5: Get Your Product URLs

After creating products, you'll get URLs like:
- Monthly: `https://YOUR_USERNAME.gumroad.com/l/grammarfix-monthly`
- Yearly: `https://YOUR_USERNAME.gumroad.com/l/grammarfix-yearly`

## Step 6: Update Your Code

1. Open `src/components/GumroadCheckout.js`
2. Find line 89-90 and replace:
```javascript
const gumroadUrls = {
  monthly: 'https://YOUR_ACTUAL_USERNAME.gumroad.com/l/your-monthly-product-id',
  yearly: 'https://YOUR_ACTUAL_USERNAME.gumroad.com/l/your-yearly-product-id'
};
```

## Step 7: Test the Integration

1. Make sure you're signed into your app
2. Go to `/billing` page  
3. Apply a test coupon code
4. Click "Choose Monthly" or "Choose Yearly"
5. Complete a test purchase
6. Verify the return URL works

## Important Notes:

- **Product Content**: Upload a simple text file or PDF with access instructions
- **Return URLs**: Set success URL to your domain + `/billing?success=true`
- **Email Collection**: Enable this to match purchases with app users
- **Webhooks**: Optional but recommended for automatic user upgrades
- **Testing**: Use Gumroad's test mode before going live

## Webhook Setup (Advanced):

If you want automatic user upgrades:
1. In product settings, enable Webhooks
2. Set webhook URL to: `https://yourdomain.com/api/gumroad-webhook`
3. Implement webhook handler in your backend

## Sample Webhook Handler:
```javascript
// This would be in your backend API
app.post('/api/gumroad-webhook', async (req, res) => {
  const { sale_id, product_id, purchaser_email } = req.body;
  
  // Find user by email and upgrade to Pro
  // Update Firebase user document
  
  res.status(200).send('OK');
});
```

## Questions?
- Check Gumroad documentation: [help.gumroad.com](https://help.gumroad.com)
- Test everything in Gumroad's sandbox mode first
- Make sure your domain is live before setting return URLs
