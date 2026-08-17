export type BagVariant =
  | "kraft"
  | "white-paper"
  | "non-woven"
  | "printed"
  | "boutique"
  | "restaurant"
  | "gift"
  | "corporate";

export interface Product {
  id: string;
  name: string;
  variant: BagVariant;
  tagline: string;
  description: string;
  sizes: string[];
  material: string;
  gsm: string;
  handleOptions: string[];
  printingOptions: string[];
  moq: string;
  customization: string[];
  applications: string[];
}

export const products: Product[] = [
  {
    id: "paper-carry-bags",
    name: "Paper Carry Bags",
    variant: "kraft",
    tagline: "Kraft & premium paper bags for retail and boutiques",
    description:
      "Sturdy kraft and premium paper carry bags built for retail counters, garment stores and brand pick-up bags. Available plain or fully custom printed.",
    sizes: ["Small (8×10 in)", "Medium (10×12 in)", "Large (12×16 in)", "Custom size on request"],
    material: "Kraft paper / Art paper",
    gsm: "Configurable — confirm at quotation",
    handleOptions: ["Twisted paper handle", "Flat paper handle", "Die-cut handle"],
    printingOptions: ["Single colour", "Multi-colour", "Full brand print"],
    moq: "To be confirmed per order specification",
    customization: ["Size", "Paper GSM", "Handle type", "Print design", "Finish (matte/gloss)"],
    applications: ["Garment stores", "Retail counters", "Boutiques", "Gift shops"],
  },
  {
    id: "non-woven-bags",
    name: "Non-Woven Bags",
    variant: "non-woven",
    tagline: "Reusable, durable bags for retail & promotions",
    description:
      "Strong, wash-friendly non-woven fabric bags designed for repeat use — ideal for supermarket checkouts, promotional giveaways and daily retail carry.",
    sizes: ["Small", "Medium", "Large", "Custom size on request"],
    material: "Non-woven polypropylene fabric",
    gsm: "Configurable — confirm at weight/GSM at quotation",
    handleOptions: ["Loop handle", "D-cut handle", "Box-bottom handle"],
    printingOptions: ["Screen print", "Offset print"],
    moq: "To be confirmed per order specification",
    customization: ["Size", "Fabric GSM", "Handle style", "Print colours", "Gusset width"],
    applications: ["Supermarkets", "Pharmacies", "Promotional events", "Retail chains"],
  },
  {
    id: "custom-printed-bags",
    name: "Custom Printed Bags",
    variant: "printed",
    tagline: "Bags printed with your logo, colours & business details",
    description:
      "Turn a plain carry bag into a branded touchpoint — your logo, brand colours, contact information and QR codes printed across paper or non-woven bases.",
    sizes: ["As per base bag type", "Custom size on request"],
    material: "Paper or non-woven, per base bag selection",
    gsm: "Configurable — confirm at quotation",
    handleOptions: ["As per base bag type"],
    printingOptions: ["Single colour", "Multi-colour", "Full brand wrap print"],
    moq: "To be confirmed per order specification",
    customization: ["Logo placement", "Brand colours", "QR code", "Contact details", "Pattern/print wrap"],
    applications: ["Any business seeking branded packaging"],
  },
  {
    id: "eco-friendly-bags",
    name: "Eco-Friendly Bags",
    variant: "non-woven",
    tagline: "Environment-conscious packaging solutions",
    description:
      "Bags manufactured with recyclable and reusable materials for businesses that want their packaging to reflect a sustainability commitment.",
    sizes: ["Small", "Medium", "Large", "Custom size on request"],
    material: "Recyclable kraft paper / reusable non-woven fabric",
    gsm: "Configurable — confirm at quotation",
    handleOptions: ["Paper twist handle", "Fabric loop handle"],
    printingOptions: ["Eco-ink single colour", "Multi-colour"],
    moq: "To be confirmed per order specification",
    customization: ["Material type", "Size", "Print design", "Handle"],
    applications: ["Eco-conscious retail brands", "Hotels", "Corporate gifting"],
  },
  {
    id: "garment-bags",
    name: "Garment Bags",
    variant: "boutique",
    tagline: "Premium shopping bags for fashion businesses",
    description:
      "Boutique-grade carry bags with a refined finish, built to complement fashion and apparel brand experiences at the billing counter.",
    sizes: ["Small", "Medium", "Large", "Custom size on request"],
    material: "Premium paper / art paper",
    gsm: "Configurable — confirm at quotation",
    handleOptions: ["Ribbon handle", "Rope handle", "Die-cut handle"],
    printingOptions: ["Foil accents", "Multi-colour brand print"],
    moq: "To be confirmed per order specification",
    customization: ["Finish (matte/gloss/soft-touch)", "Handle", "Size", "Brand print"],
    applications: ["Garment showrooms", "Fashion boutiques", "Apparel brands"],
  },
  {
    id: "food-restaurant-bags",
    name: "Food & Restaurant Bags",
    variant: "restaurant",
    tagline: "Strong takeaway & food packaging bags",
    description:
      "Grease-resistant, food-safe carry bags sized for takeaway orders, bakery pick-ups and restaurant delivery packaging.",
    sizes: ["Small (meal)", "Medium (multi-item)", "Large (bulk order)", "Custom size on request"],
    material: "Food-grade kraft paper",
    gsm: "Configurable — confirm at quotation",
    handleOptions: ["Flat paper handle", "No-handle flat pack"],
    printingOptions: ["Single colour", "Multi-colour brand print"],
    moq: "To be confirmed per order specification",
    customization: ["Grease-resistant lining option", "Size", "Brand print"],
    applications: ["Restaurants", "Bakeries", "Cloud kitchens", "Sweet shops"],
  },
  {
    id: "gift-bags",
    name: "Gift Bags",
    variant: "gift",
    tagline: "Premium bags for gifting & special occasions",
    description:
      "Finished, presentation-ready bags for gifting, celebrations and event favours — designed to make an unboxing moment feel considered.",
    sizes: ["Small", "Medium", "Large", "Custom size on request"],
    material: "Premium art paper / textured paper",
    gsm: "Configurable — confirm at quotation",
    handleOptions: ["Ribbon handle", "Rope handle"],
    printingOptions: ["Foil stamping", "Multi-colour print"],
    moq: "To be confirmed per order specification",
    customization: ["Finish", "Ribbon colour", "Print design", "Size"],
    applications: ["Gift stores", "Event favours", "Corporate gifting"],
  },
  {
    id: "corporate-bags",
    name: "Corporate Bags",
    variant: "corporate",
    tagline: "Customized bags for conferences & corporate branding",
    description:
      "Branded carry bags for conference kits, corporate events and delegate handouts — built to carry printed material and merchandise neatly.",
    sizes: ["Standard conference size", "Custom size on request"],
    material: "Paper or non-woven, per requirement",
    gsm: "Configurable — confirm at quotation",
    handleOptions: ["Loop handle", "Rope handle", "Flat handle"],
    printingOptions: ["Corporate brand print", "Multi-colour"],
    moq: "To be confirmed per order specification",
    customization: ["Corporate branding", "Size", "Material", "Handle"],
    applications: ["Corporate events", "Conferences", "Delegate kits"],
  },
];
