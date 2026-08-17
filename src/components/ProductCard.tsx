import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "../data/products";
import { BagIllustration } from "./BagIllustration";

interface ProductCardProps {
  product: Product;
  onOpen: (product: Product) => void;
  index: number;
}

export function ProductCard({ product, onOpen, index }: ProductCardProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(product)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-sm border border-line bg-white/60 p-6 text-left transition-all hover:-translate-y-1 hover:border-forest/40 hover:shadow-lg hover:shadow-ink/5"
    >
      <div className="flex h-40 items-center justify-center">
        <div className="transition-transform duration-500 group-hover:scale-105">
          <BagIllustration variant={product.variant} className="h-36 w-auto" />
        </div>
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold text-ink">{product.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{product.tagline}</p>

      <p className="mt-4 font-mono text-[11px] uppercase tracking-wide text-bronze">
        {product.sizes.slice(0, 2).join(" · ")}
      </p>

      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest">
        Request Quote
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.button>
  );
}
