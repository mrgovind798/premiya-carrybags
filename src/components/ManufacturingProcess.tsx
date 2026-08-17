import { motion } from "framer-motion";
import { processSteps } from "../data/process";
import { SectionHeading } from "./SectionHeading";

export function ManufacturingProcess() {
  return (
    <section id="manufacturing" className="bg-forest-dark py-20 text-paper md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Manufacturing"
          title="From Raw Material to Your Finished Bag"
          align="center"
          dark
        />

        <div className="relative mt-16">
          {/* connecting line */}
          <motion.div
            aria-hidden
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 right-0 top-5 hidden h-px origin-left bg-bronze/40 md:block"
          />

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 md:grid-cols-8 md:gap-x-4">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="relative"
              >
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-bronze/50 bg-forest-dark font-mono text-xs text-bronze-light">
                  {step.code}
                </div>
                <h3 className="mt-4 text-sm font-semibold text-paper">{step.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-paper/60">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
