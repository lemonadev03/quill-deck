import SlideShell from "@/components/SlideShell";

export default function Slide03() {
  return (
    <SlideShell
      title="Manila Penography already has the hard part"
      actionTitle="People trust the taste and the curation. The systems behind the business just need to catch up."
      num={2}
      source="Frame"
    >
      <div className="split-proof">
        <div className="quote-panel">
          <span className="eyebrow">What is already working</span>
          <h2>The brand is not the problem. The tools are.</h2>
        </div>
        <div className="insight-stack">
          <div className="insight-row">
            <strong>Customers trust your taste.</strong>
            <p>That trust is what makes people comfortable buying from you.</p>
          </div>
          <div className="insight-row">
            <strong>The audience already understands the point of view.</strong>
            <p>The store should make that point of view easier to browse.</p>
          </div>
          <div className="insight-row muted-row">
            <strong>The gap is operational.</strong>
            <p>The site and the spreadsheet have been making the team work harder.</p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
