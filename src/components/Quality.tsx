import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { BagIllustration } from "./BagIllustration";
import { SectionHeading } from "./SectionHeading";

const checks = [
  "Material inspection",
  "Print quality",
  "Handle strength",
  "Size consistency",
  "Finishing",
  "Packing inspection",
];

export function Quality() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Quality" title="Quality You Can Feel." />
          <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {checks.map((check) => (
              <li key={check} className="flex items-center gap-2.5 text-sm text-ink">
                <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-forest" />
                {check}
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center rounded-sm border border-line bg-paper-warm py-16"
        >
          <BagIllustration variant="kraft" showTag className="h-64 w-auto" />
        </motion.div>
      </div>
    </section>
  );
}
