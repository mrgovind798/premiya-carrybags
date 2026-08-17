/**
 * Central configuration for Premiya Carry Bags Enterprises.
 * Edit values here to update contact details, CTAs and social links
 * across the entire site — nothing below should be hardcoded elsewhere.
 */

export const company = {
  name: "Premiya Carry Bags Enterprises",
  shortName: "Premiya",
  tagline: "Carry Bags Enterprises",
  industry: "Carry Bag Manufacturer & Supplier",

  location: {
    city: "Faridabad",
    state: "Haryana",
    country: "India",
    // Placeholder — replace with the confirmed unit / office address.
    addressLine: "[Unit Address], Faridabad, Haryana, India",
    serviceArea: "Faridabad & Delhi-NCR",
  },

  contact: {
    phoneDisplay: "+91 79826 12301",
    phoneDial: "+917982612301",
    whatsappNumber: "917982612301", // digits only, country code first, no symbols
    email: "mrgovindk317@gmail.com",
    website: "www.premiyacarrybags.com",
  },

  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
  },

  cta: {
    quote: "Get a Quote",
    explore: "Explore Products",
    whatsapp: "Chat on WhatsApp",
    customOrder: "Start Your Custom Order",
    requestQuote: "Request Quote",
    requestCustomQuote: "Request Custom Quote",
    submitQuote: "Request My Quote",
    call: "Call Us",
  },

  whatsappMessage:
    "Hello Premiya Carry Bags Enterprises, I am interested in ordering customized carry bags. Please share your quotation.",
} as const;

export const whatsappLink = (message: string = company.whatsappMessage) =>
  `https://wa.me/${company.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const telLink = () => `tel:${company.contact.phoneDial}`;
export const mailLink = () => `mailto:${company.contact.email}`;
