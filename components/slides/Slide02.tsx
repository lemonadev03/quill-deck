import Image from "next/image";
import SlideShell from "@/components/SlideShell";

export default function Slide02() {
  return (
    <SlideShell
      title="Bscale helps teams move out of messy tools"
      actionTitle="Our work is useful when it makes the business easier to run day to day."
      num={1}
      source="Frame"
    >
      <div className="statement-layout intro-tight">
        <div className="large-statement">
          <span className="eyebrow">What Bscale does</span>
          <h2>Custom software, plus the team that keeps it running.</h2>
          <p>
            We build systems shaped around how your business actually runs —
            connecting the storefront, customer apps, and staff workflows, with
            automation and AI where it earns its place. Then we stay on as your
            tech team: a named account manager and an SLA, not a project you are
            left to maintain.
          </p>
          <div className="contact-row">
            <Image
              src="/images/bscalelabs-qr.svg"
              alt="QR code to bscalelabs.com"
              width={76}
              height={76}
              className="contact-qr"
            />
            <div>
              <span className="contact-label">See our work</span>
              <a className="contact-link" href="https://www.bscalelabs.com/">
                bscalelabs.com
              </a>
            </div>
          </div>
        </div>
        <div className="proof-list">
          <div>
            <span>01</span>
            <strong>Storefront &amp; launches</strong>
            <p>
              Update the store and put new products live yourself, without
              waiting on a developer.
            </p>
          </div>
          <div>
            <span>02</span>
            <strong>Payment plans &amp; back office</strong>
            <p>
              A built-in way to handle layaway and installments alongside stock
              and orders, in one operating view.
            </p>
          </div>
          <div>
            <span>03</span>
            <strong>Customer experience &amp; automation</strong>
            <p>
              Keep customers close with timely follow-ups, and automate
              inventory updates where it clearly saves time.
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
