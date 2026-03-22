# CoinKrazy Payment Integration Guide

## Overview

This guide explains how to integrate PayPal and Stripe payment processing into CoinKrazy.

## Payment Infrastructure

### Endpoints Available

- **POST /api/payments/create** - Create a new payment transaction
- **POST /api/payments/webhooks/paypal** - PayPal webhook listener
- **POST /api/payments/webhooks/stripe** - Stripe webhook listener
- **GET /api/payments/transaction/:transactionId** - Get transaction status
- **GET /api/payments/methods** - Get available payment methods
- **GET /api/payments/packages** - Get coin packages

## PayPal Integration

### Setup

1. **Create PayPal Developer Account**
   - Go to https://developer.paypal.com
   - Create a new app
   - Get your Client ID and Secret

2. **Install PayPal SDK**
   ```bash
   npm install @paypal/checkout-server-sdk
   ```

3. **Environment Variables**
   ```env
   PAYPAL_CLIENT_ID=your_client_id
   PAYPAL_CLIENT_SECRET=your_client_secret
   PAYPAL_MODE=sandbox  # or live
   ```

4. **Implementation**
   
   In the Store page, add:
   ```jsx
   <script src="https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID"></script>
   ```

   Then create orders and capture payments:
   ```typescript
   // Frontend
   const response = await fetch('/api/payments/create', {
     method: 'POST',
     body: JSON.stringify({
       amount: 39.99,
       coinPackage: '10000-gold',
       paymentMethod: 'paypal'
     })
   });
   ```

### Webhook Setup

1. Go to PayPal Developer Dashboard
2. Navigate to App Settings → Webhooks
3. Add webhook URL: `https://yourdomain.com/api/payments/webhooks/paypal`
4. Subscribe to:
   - payment.capture.completed
   - payment.capture.denied
   - payment.capture.pending
   - payment.capture.refunded

## Stripe Integration

### Setup

1. **Create Stripe Account**
   - Go to https://stripe.com
   - Create account and get API keys

2. **Install Stripe SDK**
   ```bash
   npm install stripe @stripe/react-stripe-js @stripe/stripe-js
   ```

3. **Environment Variables**
   ```env
   STRIPE_PUBLIC_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

4. **Implementation**

   In the Store page, wrap with:
   ```jsx
   import { Elements } from "@stripe/react-stripe-js";
   import { loadStripe } from "@stripe/stripe-js";

   const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY);

   <Elements stripe={stripePromise}>
     {/* Store component */}
   </Elements>
   ```

### Payment Flow

```typescript
// Create payment intent
const response = await fetch('/api/payments/create', {
  method: 'POST',
  body: JSON.stringify({
    amount: 39.99,
    coinPackage: '10000-gold',
    paymentMethod: 'stripe'
  })
});

const { clientSecret } = await response.json();

// Confirm payment with Stripe
const { paymentIntent } = await stripe.confirmPayment({
  elements,
  clientSecret,
  redirect: 'if_required'
});
```

### Webhook Setup

1. Install Stripe CLI: https://stripe.com/docs/stripe-cli
2. Run: `stripe listen --forward-to localhost:8000/api/payments/webhooks/stripe`
3. Subscribe to events:
   - payment_intent.succeeded
   - payment_intent.payment_failed
   - charge.refunded

## Database Schema (When Using Real Database)

```sql
CREATE TABLE transactions (
  id VARCHAR(255) PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  coin_package VARCHAR(100),
  payment_method VARCHAR(50),
  status ENUM('pending', 'completed', 'failed', 'refunded'),
  paypal_transaction_id VARCHAR(255),
  stripe_payment_intent_id VARCHAR(255),
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE withdrawals (
  id VARCHAR(255) PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  amount DECIMAL(10, 2),
  method ENUM('bank', 'cashapp'),
  status ENUM('pending', 'approved', 'rejected', 'completed'),
  bank_account_name VARCHAR(255),
  bank_account_number VARCHAR(255),
  bank_routing_number VARCHAR(255),
  cashapp_tag VARCHAR(255),
  created_at TIMESTAMP,
  updated_at TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## Security Considerations

1. **Always validate on server-side**
   - Never trust client-side payment amounts
   - Verify wallet balances before processing

2. **Use HTTPS only**
   - All payment endpoints must use HTTPS in production

3. **PCI Compliance**
   - Never store full credit card numbers
   - Use Stripe's Elements or PayPal's SDK

4. **API Keys**
   - Never commit API keys to git
   - Use environment variables
   - Rotate keys regularly

5. **Rate Limiting**
   - Implement rate limiting on payment endpoints
   - Prevent duplicate transactions

## Testing Credentials

### PayPal Sandbox
- Business account: coinkrazy26@gmail.com
- Personal account: buyer@example.com

### Stripe Test Cards
- Visa: 4242 4242 4242 4242
- Mastercard: 5555 5555 5555 4444
- Amex: 3782 822463 10005

## Implementation Checklist

- [ ] Set up PayPal Developer account
- [ ] Set up Stripe account
- [ ] Add environment variables
- [ ] Install required packages
- [ ] Implement PayPal button in Store page
- [ ] Implement Stripe Elements in Store page
- [ ] Set up webhooks in both services
- [ ] Test payment flow in sandbox
- [ ] Implement error handling
- [ ] Set up webhook logging
- [ ] Create transaction records
- [ ] Implement coin crediting logic
- [ ] Set up email notifications for payments
- [ ] Create payment history page
- [ ] Implement refund logic
- [ ] Move to production keys
- [ ] Set up monitoring/alerting

## Next Steps

1. Choose a database (MySQL, PostgreSQL, MongoDB)
2. Implement real transaction storage
3. Add email notifications
4. Create payment history/receipt pages
5. Implement subscription/recurring payments
6. Add 3D Secure verification for high-risk transactions
7. Implement fraud detection
8. Create accounting/reconciliation reports

## Support

For questions or issues:
- PayPal: https://developer.paypal.com/support
- Stripe: https://support.stripe.com
- CoinKrazy: support@coinkrazy.com
