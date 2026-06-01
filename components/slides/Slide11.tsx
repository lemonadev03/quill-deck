import SlideShell from "@/components/SlideShell";

export default function Slide11() {
  return (
    <SlideShell
      title="Quill is how we start the next conversation"
      actionTitle="Quill gives us a concrete starting point, so the software we build next is shaped around exactly how your team works."
      num={7}
      source="Pivot"
    >
      <div className="pivot-layout">
        <div className="pivot-card">
          <span className="eyebrow">Storefront</span>
          <h3>The site moved from code into Shopify.</h3>
        </div>
        <div className="pivot-arrow">Then</div>
        <div className="pivot-card dark">
          <span className="eyebrow">Back office</span>
          <h3>The back office should move from a spreadsheet into a clearer workflow.</h3>
        </div>
      </div>
    </SlideShell>
  );
}
