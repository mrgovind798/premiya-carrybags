import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { SpecTag } from "./SpecTag";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({ eyebrow, title, description, align = "left", dark = false }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <SpecTag>{eyebrow}</SpecTag>
      <h2
        className={`mt-4 font-display text-3xl font-semibold leading-tight text-balance sm:text-4xl ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-paper/75" : "text-ink-soft"}`}>{description}</p>
      )}
    </motion.div>
  );
}
