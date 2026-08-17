import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { BagIllustration } from "./BagIllustration";
import { SectionHeading } from "./SectionHeading";
import { company } from "../config/company";

const features = [
  "Logo printing",
  "Brand colours",
  "Contact details",
  "QR code",
  "Social media handles",
  "Custom sizes",
  "Custom handles",
  "Bulk orders",
];

export function CustomPrinting() {
  return (
    <section id="custom-printing" className="overflow-hidden bg-forest py-20 text-paper md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Custom Printing"
          title="Put Your Brand in Every Customer's Hand."
          description="We turn everyday carry bags into mobile brand ambassadors — carried out of the store and seen everywhere after."
          dark
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          {/* transformation visual: plain -> design -> branded */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 sm:gap-6"
          >
            <div className="flex flex-col items-center gap-3">
              <BagIllustration variant="white-paper" className="h-32 w-auto sm:h-40" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-paper/60">Plain Bag</span>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-bronze-light" />
            <div className="flex flex-col items-center gap-3">
              <BagIllustration variant="boutique" showTag className="h-32 w-auto sm:h-40" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-paper/60">Custom Design</span>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-bronze-light" />
            <div className="flex flex-col items-center gap-3">
              <BagIllustration variant="printed" showTag className="h-32 w-auto sm:h-40" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-paper/60">Branded Bag</span>
            </div>
          </motion.div>

          <div>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-paper/90">
                  <Check className="h-4 w-4 shrink-0 text-bronze-light" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#quote"
              className="mt-8 inline-flex items-center gap-2 rounded-sm bg-bronze px-7 py-3.5 text-sm font-semibold text-forest-dark transition-colors hover:bg-bronze-light"
            >
              {company.cta.customOrder}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
