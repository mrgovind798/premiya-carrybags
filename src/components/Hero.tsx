import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { company, whatsappLink } from "../config/company";
import { BagIllustration } from "./BagIllustration";
import { SpecTag } from "./SpecTag";

const heroBags: { variant: Parameters<typeof BagIllustration>[0]["variant"]; className: string; delay: number }[] = [
  { variant: "kraft", className: "w-28 sm:w-36 md:w-40 translate-y-6", delay: 0.1 },
  { variant: "white-paper", className: "w-24 sm:w-32 md:w-36 -translate-y-2", delay: 0.2 },
  { variant: "non-woven", className: "w-28 sm:w-36 md:w-44 translate-y-10", delay: 0.3 },
  { variant: "boutique", className: "w-24 sm:w-28 md:w-32 -translate-y-6", delay: 0.4 },
  { variant: "restaurant", className: "w-24 sm:w-30 md:w-36 translate-y-2", delay: 0.5 },
];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-paper pt-32 pb-20 md:pt-40 md:pb-28">
      {/* subtle industrial backdrop: grid + rule lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 90%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpecTag>Manufacturer · Faridabad, Delhi-NCR</SpecTag>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.08] text-ink text-balance sm:text-5xl md:text-6xl">
            Carry Bags That <span className="text-forest">Carry Your Brand.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
            Premium-quality paper, non-woven and customized carry bags manufactured for businesses across
            Faridabad and Delhi-NCR.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#quote"
              className="inline-flex items-center gap-2 rounded-sm bg-forest px-7 py-3.5 text-sm font-semibold text-paper transition-colors hover:bg-forest-light"
            >
              {company.cta.quote}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
            >
              {company.cta.explore}
            </a>
          </div>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest"
          >
            <MessageCircle className="h-4 w-4" />
            {company.cta.whatsapp}
          </a>
        </motion.div>

        <div className="relative">
          <div className="flex items-end justify-center gap-3 sm:gap-4 md:gap-5">
            {heroBags.map((bag, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: bag.delay, ease: [0.16, 1, 0.3, 1] }}
                className={bag.className}
              >
                <BagIllustration variant={bag.variant} showTag={i === 2} className="drop-shadow-xl" />
              </motion.div>
            ))}
          </div>
          <div
            aria-hidden
            className="absolute inset-x-6 bottom-0 h-10 rounded-full bg-ink/10 blur-2xl"
          />
        </div>
      </div>
    </section>
  );
}
