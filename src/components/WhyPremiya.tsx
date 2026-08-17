import { motion } from "framer-motion";
import { Factory, Sliders, ShieldCheck, Layers, Zap, MapPin } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const reasons = [
  { icon: Factory, title: "Manufacturer Direct", description: "Buy directly from the manufacturer." },
  { icon: Sliders, title: "Custom Manufacturing", description: "Sizes, materials, handles and printing can be customized." },
  { icon: ShieldCheck, title: "Consistent Quality", description: "Quality checks throughout production." },
  { icon: Layers, title: "Bulk Capacity", description: "Solutions for recurring B2B orders." },
  { icon: Zap, title: "Fast Response", description: "Quick quotation and order communication." },
  { icon: MapPin, title: "Delhi-NCR Reach", description: "Serving businesses around Faridabad and Delhi-NCR." },
];

export function WhyPremiya() {
  return (
    <section id="why-us" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading eyebrow="Why Premiya" title="Why Businesses Choose Premiya" align="center" />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              className="rounded-sm border border-line p-7"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-sm bg-forest/10">
                <Icon className="h-5 w-5 text-forest" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
