import SlideShell from "@/components/SlideShell";

export default function Slide13() {
  return (
    <SlideShell
      title="Meet Quill"
      actionTitle="The simplest way to think about it: Shopify handles the sale, and Quill helps the team manage the work around the sale."
      num={8}
      source="Quill concept"
    >
      <div className="quill-layout">
        <div className="quill-mark">Quill</div>
        <div className="insight-stack">
          <div className="insight-row">
            <strong>Products</strong>
            <p>Each item can have its specs, photos, status, and price in one place.</p>
          </div>
          <div className="insight-row">
            <strong>Customers</strong>
            <p>The team can keep track of wishlists, notes, history, and follow-ups.</p>
          </div>
          <div className="insight-row">
            <strong>Operations</strong>
            <p>Inventory and reporting can become part of the same daily view.</p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
