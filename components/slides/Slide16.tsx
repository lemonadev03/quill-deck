import SlideShell from "@/components/SlideShell";

export default function Slide16() {
  return (
    <SlideShell
      title="Quill vs. the spreadsheet"
      actionTitle="The payoff is not prettier data. It is less daily friction, fewer missed opportunities, and better retail memory."
      num={15}
      source="Quill payoff"
    >
      <div className="comparison-table">
        <div className="table-head">
          <span>Old pain</span>
          <span>Quill replacement</span>
        </div>
        <div className="table-row">
          <p>Ctrl+F to find a pen, then hunt for missing context.</p>
          <p>Searchable product record with specs, status, price, and assets.</p>
        </div>
        <div className="table-row">
          <p>Customer preferences live in memory or scattered notes.</p>
          <p>Customer profile with wishlist, purchase history, and follow-ups.</p>
        </div>
        <div className="table-row">
          <p>Inventory decisions require manual reconciliation.</p>
          <p>Clear workflow for available, reserved, sold, and needs-action items.</p>
        </div>
        <div className="table-row">
          <p>Business questions require spreadsheet cleanup.</p>
          <p>Dashboard for sell-through, demand, and brand performance.</p>
        </div>
      </div>
    </SlideShell>
  );
}
