import SlideShell from "@/components/SlideShell";

export default function Slide04() {
  return (
    <SlideShell
      title="There are two problems to solve"
      actionTitle="These are the gaps worth closing now — the day-to-day friction slowing the team down, while the brand itself is already working."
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
