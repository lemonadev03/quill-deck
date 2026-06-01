import SlideShell from "@/components/SlideShell";

export default function Slide10() {
  return (
    <SlideShell
      title="Migration is two steps"
      actionTitle="The technical foundation is ready. The remaining work is metadata cleanup, final review, and push."
      num={9}
      source="Storefront handoff"
    >
      <div className="migration-flow">
        <div>
          <span>01</span>
          <h3>Edit the production metadata</h3>
          <p>
            Finalize product descriptions, prices, brand logos, product imagery,
            navigation, SEO titles, and review placement.
          </p>
        </div>
        <div>
          <span>02</span>
          <h3>Push the theme live</h3>
          <p>
            Move from dev-store validation to the paid production store, with
            merchant-owned brand definitions created from the start.
          </p>
        </div>
      </div>
      <div className="small-note">
        Production note: bgc-pens is a dev store. The paid store should own the
        brand metaobject definition before final catalog migration.
      </div>
    </SlideShell>
  );
}
