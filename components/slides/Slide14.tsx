import SlideShell from "@/components/SlideShell";

export default function Slide14() {
  return (
    <SlideShell
      title="Quill gives us a starting point for discovery"
      actionTitle="These are the areas we think matter most, but the discovery work should confirm what the team actually needs."
      num={9}
      source="Quill discovery"
    >
      <div className="build-grid">
        <div className="build-card">
          <span>01</span>
          <h3>Inventory</h3>
          <p>Which items are available, reserved, sold, or waiting on action?</p>
        </div>
        <div className="build-card">
          <span>02</span>
          <h3>CRM</h3>
          <p>What should the team remember about each customer?</p>
        </div>
        <div className="build-card">
          <span>03</span>
          <h3>Analytics</h3>
          <p>Which numbers help the team make better buying and selling decisions?</p>
        </div>
        <div className="build-card">
          <span>04</span>
          <h3>Product repo</h3>
          <p>What product details need to be easy to find and reuse?</p>
        </div>
      </div>
    </SlideShell>
  );
}
