import { Factory, Palette, Ruler, PackageCheck, ShieldCheck, Truck } from "lucide-react";

const items = [
  { icon: Factory, label: "B2B Manufacturing" },
  { icon: Palette, label: "Custom Printing" },
  { icon: Ruler, label: "Multiple Sizes" },
  { icon: PackageCheck, label: "Bulk Orders" },
  { icon: ShieldCheck, label: "Quality Checked" },
  { icon: Truck, label: "Delhi-NCR Delivery" },
];

export function TrustStrip() {
  return (
    <section className="border-y border-line bg-paper-warm">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-line sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-2.5 px-4 py-7 text-center">
            <Icon className="h-6 w-6 text-forest" strokeWidth={1.5} />
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-soft">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
