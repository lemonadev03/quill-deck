import SlideShell from "@/components/SlideShell";

export default function Slide04() {
  return (
    <SlideShell
      title="There are two problems to solve"
      actionTitle="The first problem was that the site was hard to change. The second is that the back office still lives in a spreadsheet."
      num={3}
      source="Open loop"
    >
      <div className="cols-2">
        <div className="pain-card dark">
          <span className="eyebrow">Problem 1</span>
          <h3>The site was too hard to change.</h3>
          <ul>
            <li>Simple edits still needed technical help.</li>
            <li>The team did not have enough theme control.</li>
            <li>Small changes felt bigger than they should have.</li>
          </ul>
        </div>
        <div className="pain-card">
          <span className="eyebrow">Problem 2</span>
          <h3>The back office is still doing too much in a spreadsheet.</h3>
          <ul>
            <li>Inventory takes too much searching.</li>
            <li>Customer context is easy to lose.</li>
            <li>Reports still take manual cleanup.</li>
          </ul>
        </div>
      </div>
    </SlideShell>
  );
}
