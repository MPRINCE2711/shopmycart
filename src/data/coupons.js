export const COUPONS = [
  {
    code: 'WELCOME20',
    discountType: 'percentage',
    discountValue: 20,
    minOrder: 0,
    description: '20% OFF your next order',
    highlight: 'Welcome Offer'
  },
  {
    code: 'ORANGE25',
    discountType: 'percentage',
    discountValue: 25,
    minOrder: 50,
    description: '25% OFF on orders over $50',
    highlight: 'Most Popular'
  },
  {
    code: 'FREESHIP',
    discountType: 'shipping',
    discountValue: 100, // 100% off shipping
    minOrder: 30,
    description: 'Free Shipping on orders over $30',
    highlight: 'Free Delivery'
  },
  {
    code: 'WELCOME10',
    discountType: 'fixed',
    discountValue: 10,
    minOrder: 40,
    description: '$10 Instant Discount for new users',
    highlight: 'New Shopper'
  },
  {
    code: 'SAVE50',
    discountType: 'fixed',
    discountValue: 50,
    minOrder: 200,
    description: 'Flat $50 OFF on orders over $200',
    highlight: 'VIP Deal'
  }
];
