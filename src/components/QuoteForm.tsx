import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, UploadCloud } from "lucide-react";
import { company } from "../config/company";
import { SectionHeading } from "./SectionHeading";

const productTypes = [
  "Paper Bag",
  "Non-Woven Bag",
  "Custom Printed Bag",
  "Eco-Friendly Bag",
  "Garment Bag",
  "Food Bag",
  "Gift Bag",
  "Other",
];

interface FormState {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  productType: string;
  bagSize: string;
  quantity: string;
  printingRequired: "Yes" | "No" | "";
  handleType: string;
  deliveryLocation: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  companyName: "",
  phone: "",
  email: "",
  productType: "",
  bagSize: "",
  quantity: "",
  printingRequired: "",
  handleType: "",
  deliveryLocation: "",
  message: "",
};

type Errors = Partial<Record<keyof FormState, string>>;

function inputClasses(hasError: boolean) {
  return `w-full rounded-sm border bg-paper px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-soft/60 focus:border-forest ${
    hasError ? "border-red-400" : "border-line"
  }`;
}

export function QuoteForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Errors>({});
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const update = (field: keyof FormState) => (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    setFileName(e.target.files?.[0]?.name ?? null);
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.companyName.trim()) next.companyName = "Company name is required.";
    if (!/^[0-9+\s-]{7,15}$/.test(form.phone.trim())) next.phone = "Enter a valid phone number.";
    if (form.email.trim() && !/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email.";
    if (!form.productType) next.productType = "Select a product type.";
    if (!form.quantity.trim()) next.quantity = "Quantity is required.";
    if (!form.printingRequired) next.printingRequired = "Please choose an option.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    // No backend is wired up yet — simulate submission so the flow can be reviewed end to end.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  if (submitted) {
    return (
      <section id="quote" className="bg-paper-warm py-20 md:py-28">
        <div className="mx-auto max-w-xl px-5 text-center md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-sm border border-forest/30 bg-paper p-10"
          >
            <CheckCircle2 className="mx-auto h-12 w-12 text-forest" strokeWidth={1.5} />
            <h3 className="mt-5 font-display text-2xl font-semibold text-ink">Quote request received.</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              Thank you, {form.name.split(" ")[0] || "there"}. Our team will get back to you with pricing and
              lead time for {form.companyName || "your business"} shortly.
            </p>
            <button
              type="button"
              onClick={() => {
                setForm(initialState);
                setFileName(null);
                setSubmitted(false);
              }}
              className="mt-6 text-sm font-semibold text-forest underline underline-offset-4"
            >
              Submit another request
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="bg-paper-warm py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Get a Quote"
          title="Request Your Quotation"
          description="Share your requirement and our team will respond with pricing, MOQ and lead time."
          align="center"
        />

        <form onSubmit={onSubmit} noValidate className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Name *
            </label>
            <input id="name" value={form.name} onChange={update("name")} className={inputClasses(!!errors.name)} />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="companyName" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Company Name *
            </label>
            <input
              id="companyName"
              value={form.companyName}
              onChange={update("companyName")}
              className={inputClasses(!!errors.companyName)}
            />
            {errors.companyName && <p className="mt-1 text-xs text-red-500">{errors.companyName}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Phone Number *
            </label>
            <input id="phone" value={form.phone} onChange={update("phone")} className={inputClasses(!!errors.phone)} />
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Email
            </label>
            <input id="email" type="email" value={form.email} onChange={update("email")} className={inputClasses(!!errors.email)} />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="productType" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Product Type *
            </label>
            <select
              id="productType"
              value={form.productType}
              onChange={update("productType")}
              className={inputClasses(!!errors.productType)}
            >
              <option value="">Select a product</option>
              {productTypes.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            {errors.productType && <p className="mt-1 text-xs text-red-500">{errors.productType}</p>}
          </div>

          <div>
            <label htmlFor="bagSize" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Bag Size
            </label>
            <input
              id="bagSize"
              placeholder="e.g. 10×12 in"
              value={form.bagSize}
              onChange={update("bagSize")}
              className={inputClasses(false)}
            />
          </div>

          <div>
            <label htmlFor="quantity" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Quantity *
            </label>
            <input
              id="quantity"
              placeholder="e.g. 5,000 pieces"
              value={form.quantity}
              onChange={update("quantity")}
              className={inputClasses(!!errors.quantity)}
            />
            {errors.quantity && <p className="mt-1 text-xs text-red-500">{errors.quantity}</p>}
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Printing Required? *
            </span>
            <div className="flex gap-3 pt-1">
              {(["Yes", "No"] as const).map((opt) => (
                <label
                  key={opt}
                  className={`flex flex-1 cursor-pointer items-center justify-center rounded-sm border px-4 py-3 text-sm font-medium transition-colors ${
                    form.printingRequired === opt ? "border-forest bg-forest text-paper" : "border-line text-ink"
                  }`}
                >
                  <input
                    type="radio"
                    name="printingRequired"
                    value={opt}
                    checked={form.printingRequired === opt}
                    onChange={update("printingRequired")}
                    className="sr-only"
                  />
                  {opt}
                </label>
              ))}
            </div>
            {errors.printingRequired && <p className="mt-1 text-xs text-red-500">{errors.printingRequired}</p>}
          </div>

          <div>
            <label htmlFor="handleType" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Handle Type
            </label>
            <input
              id="handleType"
              placeholder="e.g. Twisted paper handle"
              value={form.handleType}
              onChange={update("handleType")}
              className={inputClasses(false)}
            />
          </div>

          <div>
            <label htmlFor="deliveryLocation" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Delivery Location
            </label>
            <input
              id="deliveryLocation"
              placeholder="City / area"
              value={form.deliveryLocation}
              onChange={update("deliveryLocation")}
              className={inputClasses(false)}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              value={form.message}
              onChange={update("message")}
              className={inputClasses(false)}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="logo" className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft">
              Upload Logo / Design
            </label>
            <label
              htmlFor="logo"
              className="flex cursor-pointer items-center gap-3 rounded-sm border border-dashed border-line bg-paper px-4 py-4 text-sm text-ink-soft hover:border-forest"
            >
              <UploadCloud className="h-5 w-5 shrink-0 text-forest" />
              {fileName ?? "PNG, JPG or PDF — click to upload"}
              <input id="logo" type="file" accept=".png,.jpg,.jpeg,.pdf" onChange={onFile} className="sr-only" />
            </label>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-sm bg-forest px-6 py-4 text-sm font-semibold text-paper transition-colors hover:bg-forest-light disabled:opacity-70"
            >
              {submitting ? "Submitting…" : company.cta.submitQuote}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
