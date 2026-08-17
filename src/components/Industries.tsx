import { motion } from "framer-motion";
import { industries } from "../data/industries";
import { SectionHeading } from "./SectionHeading";

export function Industries() {
  return (
    <section id="industries" className="bg-paper-warm py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Built for the businesses that hand carry bags to their customers every day."
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {industries.map(({ name, description, icon: Icon }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
              className="rounded-sm border border-line bg-paper p-5 transition-colors hover:border-forest/40"
            >
              <Icon className="h-6 w-6 text-forest" strokeWidth={1.5} />
              <h3 className="mt-4 text-sm font-semibold text-ink">{name}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
