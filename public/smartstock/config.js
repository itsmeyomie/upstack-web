// EDIT THIS FILE ONLY. The landing page and the flyer both read their details from here.
window.SS = {
  company: 'Upstack Kenya Ltd',
  whatsapp: '254700133757',            // your WhatsApp number, international format, digits only, e.g. 2547XXXXXXXX
  phoneDisplay: '0700 133 757',        // how the number should look on the flyer, e.g. 07XX XXX XXX
  siteUrl: 'https://www.upstack.co.ke/smartstock',             // the web address once the landing page is hosted, e.g. https://smartstock.co.ke (the flyer QR uses this, or WhatsApp if empty)
  trialDays: 7,
  prices: { MONTHLY: 1000, QUARTERLY: 2700, SEMIANNUAL: 5400, YEARLY: 10000, LIFETIME: 25000 },   // KES
  // REAL customer quotes only. Add one line per customer once they have agreed, with a photo file in media/ (optional), e.g.
  // { name: 'Jane W.', shop: 'Mama Jane Mini Mart, Nakuru', quote: 'I now know what I owe my suppliers and what customers owe me.', photo: 'media/jane.jpg' }
  testimonials: [],
  message: 'Hello Upstack Kenya, I would like a demo of SmartStock POS for my shop.',
};
window.SS.wa = () => 'https://wa.me/' + window.SS.whatsapp + '?text=' + encodeURIComponent(window.SS.message);
window.SS.price = (k) => window.SS.prices[k] ? 'KES ' + Number(window.SS.prices[k]).toLocaleString('en') : 'Ask us';
