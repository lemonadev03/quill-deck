import SlideShell from "@/components/SlideShell";

export default function Slide17() {
  return (
    <SlideShell
      title="The next step is a short Quill discovery"
      actionTitle="After the site decision, we spend a focused discovery period turning the Quill demo into a real scope."
      num={11}
      source="Discovery timeline"
    >
      <div className="roadmap">
        <div className="roadmap-step done">
          <span>First</span>
          <h3>Launch site</h3>
          <p>Agree on the storefront and move it toward launch.</p>
        </div>
        <div className="roadmap-step">
          <span>Then</span>
          <h3>Interview the workflow</h3>
          <p>Understand how inventory, customers, product data, and reporting work today.</p>
        </div>
        <div className="roadmap-step">
          <span>Next</span>
          <h3>Shape the first version</h3>
          <p>Decide which screens, fields, roles, and Shopify syncs actually matter.</p>
        </div>
        <div className="roadmap-step">
          <span>Finally</span>
          <h3>Build plan</h3>
          <p>Come back with a scope, timeline, and clear definition of success.</p>
        </div>
      </div>
    </SlideShell>
  );
}
