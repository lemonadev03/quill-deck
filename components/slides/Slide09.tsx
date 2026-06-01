import SlideShell from "@/components/SlideShell";

export default function Slide09() {
  return (
    <SlideShell
      title="The team should not need a developer for normal store edits"
      actionTitle="The main change is ownership. The storefront becomes something the merchant can manage."
      num={6}
      source="Storefront handoff"
    >
      <div className="before-after">
        <div className="before">
          <span className="eyebrow">Before</span>
          <h3>Before, normal edits still felt technical.</h3>
          <ul>
            <li>Content edits took longer than they should have.</li>
            <li>Merchandising depended on technical help.</li>
            <li>Brand browsing was not clean enough.</li>
          </ul>
        </div>
        <div className="after">
          <span className="eyebrow">After</span>
          <h3>Now, the team can work inside Shopify.</h3>
          <ul>
            <li>Sections can be updated directly.</li>
            <li>Products and brands are managed in the store model.</li>
            <li>Launch does not require rebuilding the site.</li>
          </ul>
        </div>
      </div>
    </SlideShell>
  );
}
