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
        <div className="quill-showcase">
          <div className="quill-brand">
            <img src="/images/logos/quill.svg" alt="Quill logo" width={34} height={34} />
            <div>
              <strong>Quill</strong>
              <span>The manager&apos;s desk</span>
            </div>
          </div>
          <div className="quill-shot">
            <img src="/images/quill-app.png" alt="Quill — morning dashboard" />
          </div>
          <div className="quill-cta">
            <img className="quill-qr" src="/images/quill-qr.svg" alt="QR code to quill.bscalelabs.com" />
            <div>
              <span className="cta-label">See it live</span>
              <a className="cta-link" href="https://quill.bscalelabs.com/">
                quill.bscalelabs.com
              </a>
            </div>
          </div>
        </div>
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
