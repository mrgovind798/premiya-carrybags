import type { LucideIcon } from "lucide-react";
import {
  Shirt,
  Store,
  UtensilsCrossed,
  Croissant,
  Pill,
  Candy,
  Hotel,
  Gem,
  ShoppingCart,
  Building2,
  PartyPopper,
  Package,
} from "lucide-react";

export interface Industry {
  name: string;
  description: string;
  icon: LucideIcon;
}

export const industries: Industry[] = [
  { name: "Fashion & Garments", description: "Boutique-grade bags for showroom counters.", icon: Shirt },
  { name: "Retail", description: "Everyday carry bags for store checkouts.", icon: Store },
  { name: "Food & Restaurants", description: "Grease-resistant takeaway packaging.", icon: UtensilsCrossed },
  { name: "Bakery", description: "Right-sized bags for baked goods.", icon: Croissant },
  { name: "Pharmacy", description: "Discreet, reliable counter bags.", icon: Pill },
  { name: "Sweet Shops", description: "Festive-ready packaging for sweets.", icon: Candy },
  { name: "Hotels", description: "Branded amenity & takeaway bags.", icon: Hotel },
  { name: "Boutiques", description: "Premium finish for fashion retail.", icon: Gem },
  { name: "Supermarkets", description: "Bulk non-woven bags for checkouts.", icon: ShoppingCart },
  { name: "Corporate", description: "Conference kits & delegate bags.", icon: Building2 },
  { name: "Events", description: "Branded favour & giveaway bags.", icon: PartyPopper },
  { name: "E-commerce", description: "Branded packaging for delivery.", icon: Package },
];
