import {featuredProducts} from "@/lib/mock-data";

export default function Cover() {
  return (
    <div className="slide cover-slide">
      <div className="cover-copy">
        <span className="eyebrow">Bscale Labs x Manila Penography</span>
        <h1>Shopify migration demo and software delivery plan.</h1>
        <div className="rule" />
        <p>
          Today we will walk through the migrated storefront, show what has
          already been delivered, and use Quill to discuss the next software
          discovery step.
        </p>
        <span className="meta-line">
          June 2026 / Working deck
        </span>
      </div>
      <div className="cover-products" aria-hidden="true">
        {featuredProducts.slice(0, 3).map((product) => (
          <div className="cover-product" key={product.name}>
            <img src={product.image} alt="" />
            <span>{product.brand}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
