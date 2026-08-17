import { motion } from "framer-motion";
import { BagIllustration } from "./BagIllustration";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        <SectionHeading
          eyebrow="About Premiya"
          title="Built for Businesses. Designed for Brands."
          description="Premiya Carry Bags Enterprises manufactures customized carry-bag solutions for businesses across Faridabad and Delhi-NCR — from everyday paper and non-woven bags to fully branded, print-ready packaging. Every order is approached as a specification to be matched: material, size, handle and print worked out with the business before production begins."
        />

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-3 items-end justify-items-center gap-4"
        >
          <BagIllustration variant="white-paper" className="h-28 w-auto" />
          <BagIllustration variant="kraft" showTag className="h-36 w-auto" />
          <BagIllustration variant="non-woven" className="h-28 w-auto" />
        </motion.div>
      </div>
    </section>
  );
}
