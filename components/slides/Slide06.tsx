import SlideShell from "@/components/SlideShell";

export default function Slide06() {
  return (
    <SlideShell
      title="The trap you were in"
      actionTitle="Hydrogen and Oxygen were powerful, but they put everyday retail edits behind a developer workflow."
      num={5}
      source="Problem #1"
    >
      <div className="trap-layout">
        <div className="terminal-card">
          <span>hydrogen deploy</span>
          <span>oxygen preview</span>
          <span>custom code</span>
          <span>developer-only edits</span>
        </div>
        <div className="insight-stack">
          <div className="insight-row">
            <strong>The wrong owner</strong>
            <p>Merchandising decisions were forced through engineering.</p>
          </div>
          <div className="insight-row">
            <strong>The wrong speed</strong>
            <p>Changing copy, sections, or products could not happen in the flow of retail.</p>
          </div>
          <div className="insight-row">
            <strong>The wrong risk</strong>
            <p>Even small edits carried the anxiety of breaking the storefront.</p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
