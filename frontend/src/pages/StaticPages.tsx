export function FAQPage() {
  const faqs = [
    { q: 'Are the clothes authentic?', a: 'Yes! All LUXE clothing is sourced directly from factories that serve European and American markets. Each item is genuine and meticulously inspected before listing.' },
    { q: 'How are sizes determined?', a: 'We use LUXE sizing, not the original brand label. Each piece is physically measured — chest width and body length — to ensure accurate fit categorization.' },
    { q: 'What is your return policy?', a: 'We offer a 5-day hassle-free return from the date of delivery. Items must be unwashed, unworn, and in original condition with tags intact.' },
    { q: 'Do you offer Cash on Delivery?', a: 'Yes! COD is available across India. You can choose COD at checkout.' },
    { q: 'How long does delivery take?', a: 'Standard delivery takes 3-7 business days. Express shipping is free on all orders.' },
    { q: 'Can I track my order?', a: 'Absolutely. Use the Order Tracking page with your Order ID and email address to get real-time updates.' },
    { q: 'What payment methods do you accept?', a: 'We accept UPI, Credit/Debit Cards, Net Banking, International Cards, Wallets via Razorpay, and Cash on Delivery.' },
    { q: 'How do I contact support?', a: 'You can reach us via email at support@LUXE.in, WhatsApp, or our Contact page. We respond within 24 hours.' },
  ];

  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-2">Frequently Asked Questions</h1>
      <p className="text-sm text-[#737373] mb-10">Everything you need to know about LUXE.</p>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <details key={i} className="border border-[#d4d4d4] group">
            <summary className="px-5 py-4 text-sm font-medium cursor-pointer flex items-center justify-between select-none">
              {faq.q}
              <span className="text-[#737373] group-open:rotate-180 transition-transform">↓</span>
            </summary>
            <p className="px-5 pb-4 text-sm text-[#737373] leading-relaxed">{faq.a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}

export function RefundPolicyPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-8">Refund Policy</h1>
      <div className="prose prose-sm text-[#737373] space-y-4">
        <h2 className="text-base font-bold text-black">Returns</h2>
        <p>We offer a 5-day return window from the date of delivery. To be eligible, items must be unworn, unwashed, and in original condition with all tags attached.</p>

        <h2 className="text-base font-bold text-black">Non-Returnable Items</h2>
        <p>Socks, innerwear, and sale items marked as "Final Sale" cannot be returned.</p>

        <h2 className="text-base font-bold text-black">Refund Process</h2>
        <p>Once we receive and inspect the returned item, we will process your refund within 5-7 business days to the original payment method. COD orders will receive a bank transfer refund.</p>

        <h2 className="text-base font-bold text-black">How to Initiate a Return</h2>
        <p>Contact us at support@LUXE.in or WhatsApp with your order ID and reason for return. Our team will provide a return shipping label.</p>

        <h2 className="text-base font-bold text-black">Damaged or Wrong Items</h2>
        <p>If you received a damaged or incorrect item, please contact us within 48 hours of delivery with photos. We will arrange a replacement or full refund.</p>
      </div>
    </main>
  );
}

export function AboutPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-8">About LUXE</h1>
      <div className="space-y-4 text-sm text-[#737373] leading-relaxed">
        <p>
          <strong className="text-black">LUXE</strong> is a minimal, fast-loading clothing store built for the modern Indian shopper who values quality over quantity.
        </p>
        <p>
          We source premium clothing from factories that manufacture for <strong className="text-black">European and American markets</strong> — brands like Lacoste, Armani Exchange, Ralph Lauren, Calvin Klein, Tommy Hilfiger, Nike, and Adidas — at a fraction of the retail price.
        </p>
        <p>
          Every piece at LUXE is <strong className="text-black">physically measured</strong> by our team and listed with accurate LUXE sizing (not the brand label) so you always get the right fit.
        </p>
        <p>
          We believe in <strong className="text-black">no fluff, no bloat</strong> — just great clothes, honest prices, and fast delivery across India.
        </p>
        <div className="border-l-2 border-black pl-4 mt-6">
          <p className="text-black font-medium italic">"Wear well. Pay less. Live LUXE."</p>
        </div>
      </div>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-8">Privacy Policy</h1>
      <div className="space-y-4 text-sm text-[#737373] leading-relaxed">
        <p>At LUXE, your privacy matters. This policy explains how we collect, use, and protect your personal information.</p>
        <h2 className="text-base font-bold text-black">Information We Collect</h2>
        <p>We collect information you provide during checkout (name, email, address, phone) and anonymous usage data to improve our service.</p>
        <h2 className="text-base font-bold text-black">How We Use It</h2>
        <p>Your information is used solely for order fulfillment, customer support, and (with your consent) marketing communications.</p>
        <h2 className="text-base font-bold text-black">Data Security</h2>
        <p>All transactions are processed through Razorpay's secure encrypted gateway. We do not store payment card details.</p>
        <h2 className="text-base font-bold text-black">Contact</h2>
        <p>For privacy concerns, email us at privacy@LUXE.in</p>
      </div>
    </main>
  );
}

export function ShippingPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-8">Shipping Policy</h1>
      <div className="space-y-4 text-sm text-[#737373] leading-relaxed">
        <div className="bg-[#dfdede] px-4 py-3 text-black font-medium text-sm">
          🚚 Free Express Shipping on all orders across India
        </div>
        <h2 className="text-base font-bold text-black">Delivery Timeline</h2>
        <p>Orders are processed within 1-2 business days. Standard delivery takes 3-7 business days depending on your location.</p>
        <h2 className="text-base font-bold text-black">Tracking</h2>
        <p>You will receive a tracking link via email/SMS once your order is shipped. You can also track via our Order Tracking page.</p>
        <h2 className="text-base font-bold text-black">Remote Areas</h2>
        <p>Delivery to remote or hard-to-reach areas may take an additional 2-3 days. COD may not be available in all pin codes.</p>
      </div>
    </main>
  );
}

export function TermsPage() {
  return (
    <main className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-8">Terms of Service</h1>
      <div className="space-y-4 text-sm text-[#737373] leading-relaxed">
        <p>By using LUXE, you agree to these terms. Please read them carefully.</p>
        <h2 className="text-base font-bold text-black">Use of Site</h2>
        <p>You must be 18 years or older to make a purchase. You agree to provide accurate information during checkout.</p>
        <h2 className="text-base font-bold text-black">Product Descriptions</h2>
        <p>We make every effort to display products accurately. Colors may vary slightly due to screen calibration and photography lighting.</p>
        <h2 className="text-base font-bold text-black">Pricing</h2>
        <p>All prices are in Indian Rupees (INR) and inclusive of GST. We reserve the right to change prices without prior notice.</p>
        <h2 className="text-base font-bold text-black">Limitation of Liability</h2>
        <p>LUXE shall not be liable for any indirect or consequential damages arising from the use of our products or services.</p>
      </div>
    </main>
  );
}
