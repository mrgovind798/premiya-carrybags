import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Product } from "../data/products";
import { BagIllustration } from "./BagIllustration";
import { company } from "../config/company";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

function SpecRow({ label, value }: { label: string; value: string | string[] }) {
  return (
    <div className="grid grid-cols-3 gap-4 border-b border-line/70 py-3.5 text-sm last:border-none">
      <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">{label}</dt>
      <dd className="col-span-2 text-ink">{Array.isArray(value) ? value.join(", ") : value}</dd>
    </div>
  );
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-lg bg-paper sm:rounded-sm"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper px-6 py-4">
              <span className="font-mono text-xs uppercase tracking-widest text-bronze">Product Spec</span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="rounded-sm p-1.5 text-ink-soft hover:bg-paper-warm hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-8 p-6 md:grid-cols-[0.8fr_1.2fr] md:p-8">
              <div className="flex items-center justify-center rounded-sm bg-paper-warm py-10">
                <BagIllustration variant={product.variant} showTag className="h-56 w-auto" />
              </div>

              <div>
                <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">{product.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{product.description}</p>

                <dl className="mt-6 border-t border-line">
                  <SpecRow label="Sizes" value={product.sizes} />
                  <SpecRow label="Material" value={product.material} />
                  <SpecRow label="GSM" value={product.gsm} />
                  <SpecRow label="Handles" value={product.handleOptions} />
                  <SpecRow label="Printing" value={product.printingOptions} />
                  <SpecRow label="MOQ" value={product.moq} />
                  <SpecRow label="Customization" value={product.customization} />
                  <SpecRow label="Applications" value={product.applications} />
                </dl>

                <a
                  href="#quote"
                  onClick={onClose}
                  className="mt-7 inline-flex items-center justify-center rounded-sm bg-forest px-6 py-3.5 text-sm font-semibold text-paper hover:bg-forest-light"
                >
                  {company.cta.requestCustomQuote}
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
