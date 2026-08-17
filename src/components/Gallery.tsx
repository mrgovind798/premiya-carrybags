import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { BagVariant } from "../data/products";
import { BagIllustration } from "./BagIllustration";
import { SectionHeading } from "./SectionHeading";

const galleryItems: { variant: BagVariant; label: string; span: string }[] = [
  { variant: "kraft", label: "Kraft Bags", span: "row-span-2" },
  { variant: "white-paper", label: "White Paper Bags", span: "" },
  { variant: "printed", label: "Custom Printed Bags", span: "" },
  { variant: "non-woven", label: "Non-Woven Bags", span: "row-span-2" },
  { variant: "boutique", label: "Boutique Bags", span: "" },
  { variant: "restaurant", label: "Restaurant Bags", span: "" },
  { variant: "gift", label: "Gift Bags", span: "row-span-2" },
  { variant: "corporate", label: "Corporate Bags", span: "" },
];

export function Gallery() {
  const [active, setActive] = useState<typeof galleryItems[number] | null>(null);

  return (
    <section className="bg-paper-warm py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Gallery" title="A Closer Look at the Range" />

        <div className="mt-12 grid grid-cols-2 auto-rows-[130px] gap-4 sm:grid-cols-4 sm:auto-rows-[160px]">
          {galleryItems.map((item) => (
            <button
              key={item.variant + item.label}
              type="button"
              onClick={() => setActive(item)}
              className={`group relative flex items-center justify-center overflow-hidden rounded-sm border border-line bg-paper ${item.span}`}
            >
              <BagIllustration
                variant={item.variant}
                className="h-full w-auto p-4 transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent px-3 py-2 text-left text-xs font-medium text-paper opacity-0 transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/80 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="relative flex max-h-[80vh] w-full max-w-md flex-col items-center rounded-sm bg-paper p-10"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close image"
                className="absolute right-4 top-4 rounded-sm p-1.5 text-ink-soft hover:bg-paper-warm"
              >
                <X className="h-5 w-5" />
              </button>
              <BagIllustration variant={active.variant} showTag className="h-72 w-auto" />
              <p className="mt-6 font-display text-lg font-semibold text-ink">{active.label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
