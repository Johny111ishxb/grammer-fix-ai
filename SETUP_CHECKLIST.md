# ✅ GrammarFix AI Setup Checklist

## Gumroad Setup Progress:

### Account & Profile:
- [ ] Create Gumroad account at gumroad.com
- [ ] Complete profile information
- [ ] Add payment/tax details
- [ ] Verify email address

### Products Creation:
- [ ] Create Monthly Plan ($5) product
- [ ] Create Yearly Plan ($50) product  
- [ ] Add proper descriptions and tags
- [ ] Upload content files (access instructions)

### Product Configuration:
- [ ] Enable "Collect customer email" for both products
- [ ] Enable "Allow discount codes" for both products
- [ ] Set thank you page URLs
- [ ] Configure refund policy (30 days)

### Discount Codes:
- [ ] Create SAVE20 (20% off) code
- [ ] Create EARLY50 (50% off) code
- [ ] Create STUDENT (30% off) code  
- [ ] Create WELCOME10 (10% off) code

### Code Updates:
- [ ] Copy your actual product URLs from Gumroad
- [ ] Update `src/components/GumroadCheckout.js` lines 89-90
- [ ] Replace YOUR_GUMROAD_USERNAME with actual username
- [ ] Test the checkout flow

### Testing:
- [ ] Test monthly plan purchase flow
- [ ] Test yearly plan purchase flow
- [ ] Test coupon codes work
- [ ] Verify return URLs work correctly
- [ ] Check user gets upgraded to Pro status

## Your Product URLs:
```
Monthly: https://_________.gumroad.com/l/_________
Yearly:  https://_________.gumroad.com/l/_________
```

## Next Steps After Setup:
1. Deploy your app to a live domain (Netlify, Vercel, etc.)
2. Update return URLs in Gumroad to use live domain
3. Test end-to-end payment flow
4. Set up Gumroad webhooks for automatic user upgrades (optional)
5. Monitor sales in Gumroad dashboard

## Support:
- Gumroad Help: help.gumroad.com
- Your App Issues: Check browser console for errors
- Payment Problems: Check Gumroad seller dashboard
