export const metadata = { title: "Return Policy - EezzyMart" };

export default function ReturnPolicyPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-3xl font-bold mb-8">Return & Refund Policy</h1>
      <div className="prose max-w-none text-gray-dark leading-relaxed space-y-6">
        <p className="text-sm text-gray-dark">Last updated: January 1, 2026</p>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">1. Return Eligibility</h2>
          <p>You may return most items purchased from EezzyMart within 30 days of delivery for a full refund. Items must be returned in their original condition, unused, and in the original packaging. Some items such as perishable goods, personalized items, and intimate products are not eligible for return.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">2. How to Initiate a Return</h2>
          <p>To initiate a return, contact our customer service team at support@eezzymart.com with your order number and reason for return. We will provide you with return instructions and a return authorization number. Please include the return authorization number with your returned package.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">3. Refund Process</h2>
          <p>Once we receive your returned item and verify its condition, we will process your refund within 5-7 business days. Refunds will be issued to the original payment method. For Cash on Delivery orders, refunds will be processed via bank transfer.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">4. Damaged or Defective Items</h2>
          <p>If you receive a damaged or defective item, please contact us immediately with photos of the damage. We will arrange a free return pickup and send a replacement or issue a full refund, including shipping costs.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">5. Exchanges</h2>
          <p>If you wish to exchange an item for a different size, color, or product, please return the original item and place a new order. This ensures the fastest processing of your exchange.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">6. Return Shipping</h2>
          <p>For standard returns, the customer is responsible for return shipping costs unless the return is due to an error on our part or a defective product. We recommend using a trackable shipping service for your return.</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-foreground mb-3">7. Contact Us</h2>
          <p>If you have any questions about our return policy, please don&apos;t hesitate to reach out to us at support@eezzymart.com or call us at +1 (234) 567-890.</p>
        </section>
      </div>
    </div>
  );
}
