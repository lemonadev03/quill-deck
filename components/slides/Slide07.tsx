import SlideShell from "@/components/SlideShell";

export default function Slide07() {
  return (
    <SlideShell
      title="The new storefront gives the team control"
      actionTitle="The site is now built in the place Shopify expects the merchant to work."
      num={4}
      source="Shipped storefront"
    >
      <div className="build-grid">
        <div className="build-card">
          <span>01</span>
          <h3>Editable theme</h3>
          <p>The site is on Dawn, so normal edits can happen in Shopify.</p>
        </div>
        <div className="build-card">
          <span>02</span>
          <h3>Real catalog</h3>
          <p>The dev store has 17 products and 50 SKUs published.</p>
        </div>
        <div className="build-card">
          <span>03</span>
          <h3>Brand browsing</h3>
          <p>Brands now have a clean path through Shopify collections.</p>
        </div>
        <div className="build-card">
          <span>04</span>
          <h3>Handoff path</h3>
          <p>The remaining work is content polish, review, and launch.</p>
        </div>
      </div>
    </SlideShell>
  );
}
