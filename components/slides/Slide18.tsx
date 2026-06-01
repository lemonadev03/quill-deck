import SlideShell from "@/components/SlideShell";

export default function Slide18() {
  return (
    <SlideShell
      title="Why Bscale"
      actionTitle="We already understand the business shape, the Shopify foundation, and the operating pain. The next build starts with context, not discovery theater."
      num={17}
      source="Why us"
    >
      <div className="why-grid">
        <div>
          <span className="eyebrow">Know your business</span>
          <h3>We have already worked through the storefront, catalog, and brand model.</h3>
        </div>
        <div>
          <span className="eyebrow">Build for PH operators</span>
          <h3>The goal is practical adoption by the people actually running the day.</h3>
        </div>
        <div>
          <span className="eyebrow">Long-term system</span>
          <h3>Quill can start small, then compound into your operating layer.</h3>
        </div>
      </div>
    </SlideShell>
  );
}
