import SlideShell from "@/components/SlideShell";

export default function Slide02() {
  return (
    <SlideShell
      title="Bscale helps teams move out of messy tools"
      actionTitle="Our work is useful when it makes the business easier to run day to day."
      num={1}
      source="Frame"
    >
      <div className="statement-layout">
        <div className="large-statement">
          <span className="eyebrow">For the new faces</span>
          <h2>We build the software around how the team already works.</h2>
          <p>
            The goal is not to add another system. The goal is to remove the
            workarounds that slow everyone down.
          </p>
        </div>
        <div className="proof-list">
          <div>
            <span>01</span>
            <strong>Storefronts</strong>
            <p>The team should be able to update the site without waiting on code.</p>
          </div>
          <div>
            <span>02</span>
            <strong>Back office</strong>
            <p>The daily operating view should be easier than searching a sheet.</p>
          </div>
          <div>
            <span>03</span>
            <strong>Automation</strong>
            <p>Automation only belongs where it clearly saves time.</p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
