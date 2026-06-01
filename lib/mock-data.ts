export const deckMeta = {
  brand: "The Manila Penography",
  title: "Brand-led storefront plan",
  subtitle: "A working deck scaffold for catalog, merchandising, and launch polish",
  date: "June 2026",
  classification: "Internal draft",
};

export const catalogMetrics = [
  {
    value: "17",
    label: "Products",
    detail: "Active and published to Online Store",
  },
  {
    value: "50",
    label: "SKUs",
    detail: "Variant-ready seed catalog",
  },
  {
    value: "10",
    label: "Brands",
    detail: "Vendor-indexed with brand metaobjects",
  },
  {
    value: "100%",
    label: "Published",
    detail: "Dev store catalog is browsable",
  },
];

export const tracks = [
  {
    name: "Shopify Dawn",
    status: "Live dev theme",
    note: "Production path. Theme 149405565064 on bgc-pens.",
  },
  {
    name: "Admin API",
    status: "Catalog tooling",
    note: "Seeds products, vendors, metaobjects, and smart collections.",
  },
  {
    name: "Hydrogen v2",
    status: "Design source",
    note: "Minimal visual system from The Manila Penography to borrow from.",
  },
];

export const brands = [
  {name: "Montblanc", handle: "montblanc", country: "Germany", count: 2, logo: "/images/logos/montblanc.png"},
  {name: "Lamy", handle: "lamy", country: "Germany", count: 3, logo: "/images/logos/lamy.png"},
  {name: "Pilot", handle: "pilot", country: "Japan", count: 3, logo: "/images/logos/pilot.png"},
  {name: "Pelikan", handle: "pelikan", country: "Germany", count: 2, logo: "/images/logos/pelikan.png"},
  {name: "Sailor", handle: "sailor", country: "Japan", count: 1, logo: "/images/logos/sailor.png"},
];

export const featuredProducts = [
  {
    brand: "Montblanc",
    name: "Meisterstuck 149",
    price: "PHP 58,000",
    image: "/images/products/montblanc-meisterstuck-149.png",
    angle: "Flagship luxury anchor",
  },
  {
    brand: "Lamy",
    name: "Safari",
    price: "PHP 1,850",
    image: "/images/products/lamy-safari.png",
    angle: "Accessible starter pen",
  },
  {
    brand: "Pilot",
    name: "Custom 823",
    price: "PHP 18,500",
    image: "/images/products/pilot-custom-823.png",
    angle: "Collector-grade Japanese writing",
  },
  {
    brand: "Pelikan",
    name: "Souveran M800",
    price: "PHP 42,000",
    image: "/images/products/pelikan-souveran-m800.png",
    angle: "Premium piston filler",
  },
  {
    brand: "Sailor",
    name: "Pro Gear",
    price: "PHP 16,500",
    image: "/images/products/sailor-pro-gear.png",
    angle: "Nib-led enthusiast pick",
  },
];

export const merchSections = [
  {
    title: "Hero",
    copy: "A full-bleed product-led first viewport with concise curator positioning.",
  },
  {
    title: "Shop by brand",
    copy: "Native vendor collections for fast, indexed brand browsing.",
  },
  {
    title: "Saturday drops",
    copy: "A repeatable new-arrivals block that trains customers to revisit.",
  },
  {
    title: "Collector proof",
    copy: "Reviews, condition notes, and authenticity cues before checkout.",
  },
];

export const buildPlan = [
  {
    phase: "01",
    title: "Replace imagery",
    body: "Add reliable product shots and brand logos before homepage polish.",
  },
  {
    phase: "02",
    title: "Add brand browsing",
    body: "Use smart collections and vendor filters instead of full-catalog Liquid scans.",
  },
  {
    phase: "03",
    title: "Polish Dawn theme",
    body: "Add homepage sections while keeping theme-editor control intact.",
  },
  {
    phase: "04",
    title: "Prepare paid store",
    body: "Recreate merchant-owned brand definitions before production transfer.",
  },
];
