import { useState } from "react";
import { products, type Product } from "../data/products";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";
import { SectionHeading } from "./SectionHeading";

export function Products() {
  const [active, setActive] = useState<Product | null>(null);

  return (
    <section id="products" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Product Range"
          title="Carry Bags for Every Business"
          description="Eight core bag categories, each fully customizable in size, material, handle and print."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} onOpen={setActive} />
          ))}
        </div>
      </div>

      <ProductModal product={active} onClose={() => setActive(null)} />
    </section>
  );
}
