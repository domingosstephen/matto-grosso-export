export interface Product {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  image: string;
  specs: { label: string; value: string }[];
  applications: string[];
}

export const products: Product[] = [
  {
    slug: "sunflower-oil",
    name: "Refined Sunflower Oil",
    shortDescription:
      "Premium refined sunflower oil sourced from Brazil's finest crops, suitable for food production, retail distribution, and industrial applications.",
    description:
      "Our refined sunflower oil undergoes a rigorous refining, bleaching, and deodorizing process to deliver a clean, neutral-flavored oil that meets the highest international food safety standards. Ideal for cooking, frying, and food manufacturing, it provides consistent quality batch after batch.",
    image: "/images/products/sunflower-oil.jpeg",
    specs: [
      { label: "Processing", value: "Refined, Bleached & Deodorized (RBD)" },
      { label: "Free Fatty Acid", value: "0.1% max" },
      { label: "Moisture", value: "0.1% max" },
      { label: "Packaging", value: "PET Bottles / Flexitank / Drums" },
    ],
    applications: [
      "Food manufacturing",
      "Retail distribution",
      "Commercial kitchens",
      "Industrial processing",
    ],
  },
  {
    slug: "soybean-oil",
    name: "Soybean Oil",
    shortDescription:
      "High-quality soybean oil processed to international standards for food, industrial, and wholesale markets worldwide.",
    description:
      "Sourced from premium Brazilian soybeans, our soybean oil is available in both refined and crude grades to suit diverse industrial and culinary requirements. With strict quality controls at every stage, we ensure consistent purity and performance for large-scale buyers.",
    image: "/images/products/soybean-oil.jpg",
    specs: [
      { label: "Grades Available", value: "Refined & Crude" },
      { label: "Free Fatty Acid", value: "0.2% max" },
      { label: "Moisture", value: "0.1% max" },
      { label: "Packaging", value: "Flexitank / Drums / PET Bottles" },
    ],
    applications: [
      "Food processing",
      "Animal feed production",
      "Biodiesel manufacturing",
      "Wholesale distribution",
    ],
  },
  {
    slug: "icumsa-45-sugar",
    name: "ICUMSA 45 Sugar",
    shortDescription:
      "Premium refined white sugar graded at ICUMSA 45, the benchmark for quality in the international sugar trade.",
    description:
      "Our ICUMSA 45 refined white sugar represents the highest grade available in the global market. With exceptional purity and polarization, it is the preferred choice for food and beverage manufacturers, confectioneries, and distributors who demand uncompromising quality.",
    image: "/images/products/sugar.jpg",
    specs: [
      { label: "ICUMSA Rating", value: "45 RBU max" },
      { label: "Polarization", value: "99.80\u00B0 min" },
      { label: "Moisture", value: "0.04% max" },
      { label: "Packaging", value: "25kg / 50kg PP Bags" },
    ],
    applications: [
      "Beverage production",
      "Confectionery",
      "Food manufacturing",
      "Retail & wholesale",
    ],
  },
  {
    slug: "yellow-corn",
    name: "Yellow Corn",
    shortDescription:
      "Export-grade yellow corn cultivated in Brazil's most productive agricultural regions for animal feed, food processing, and industrial use.",
    description:
      "Our yellow corn is carefully selected, dried, and cleaned to meet stringent export specifications. Available in both GMO and non-GMO varieties, it serves the global animal feed industry, food processors, and starch manufacturers with reliable, high-volume supply.",
    image: "/images/products/yellow-corn.png",
    specs: [
      { label: "Moisture", value: "14% max" },
      { label: "Broken Kernels", value: "3% max" },
      { label: "Foreign Matter", value: "1% max" },
      { label: "Varieties", value: "GMO & Non-GMO Available" },
    ],
    applications: [
      "Animal feed",
      "Starch & ethanol production",
      "Food processing",
      "Industrial use",
    ],
  },
  {
    slug: "soybeans",
    name: "Soybeans",
    shortDescription:
      "Premium Brazilian soybeans with high protein and oil content, meeting international standards for crushing, feed, and food production.",
    description:
      "Brazil is the world's leading soybean producer, and our soybeans reflect that legacy of excellence. With guaranteed minimum protein and oil content, they are ideal for crushing plants, animal feed operations, and food-grade applications across global markets.",
    image: "/images/products/soybeans.jpg",
    specs: [
      { label: "Moisture", value: "13% max" },
      { label: "Protein Content", value: "35% min" },
      { label: "Oil Content", value: "18% min" },
      { label: "Foreign Matter", value: "1% max" },
    ],
    applications: [
      "Oil extraction & crushing",
      "Animal feed",
      "Soy food products",
      "Global trading",
    ],
  },
  {
    slug: "frozen-chicken",
    name: "Frozen Chicken",
    shortDescription:
      "Frozen poultry products including whole chicken and selected cuts, processed under strict sanitary standards with Halal certification available.",
    description:
      "Our frozen chicken products are sourced from USDA and SIF-certified processing facilities in Brazil, one of the world's top poultry exporters. Every product is blast-frozen at -18\u00B0C to preserve freshness, flavor, and nutritional value during international transit.",
    image: "/images/products/frozen-chicken.jpg",
    specs: [
      { label: "Products", value: "Whole Chicken & Selected Cuts" },
      { label: "Storage Temperature", value: "-18\u00B0C" },
      { label: "Certification", value: "Halal Available" },
      { label: "Packaging", value: "10kg / 15kg Cartons" },
    ],
    applications: [
      "Food service & hospitality",
      "Retail & supermarket chains",
      "Wholesale distribution",
      "Institutional catering",
    ],
  },
  {
    slug: "rice",
    name: "Long Grain White Rice",
    shortDescription:
      "Export-quality long grain white rice available in multiple broken-percentage grades for wholesale, retail, and food service markets.",
    description:
      "Our long grain white rice is milled and polished to deliver the clean, consistent quality that international buyers expect. Available in 5%, 10%, and 25% broken grades, it meets the requirements of diverse markets from premium retail to large-scale food service.",
    image: "/images/products/rice.jpg",
    specs: [
      { label: "Grain Type", value: "Long Grain White" },
      { label: "Broken Percentage", value: "5% / 10% / 25%" },
      { label: "Moisture", value: "14% max" },
      { label: "Packaging", value: "25kg / 50kg PP Bags" },
    ],
    applications: [
      "Retail distribution",
      "Food service",
      "Wholesale & bulk supply",
      "Food manufacturing",
    ],
  },
];
