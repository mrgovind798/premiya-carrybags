export interface ProcessStep {
  code: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  { code: "01", title: "Material Selection", description: "Paper or non-woven fabric is chosen to match strength and finish requirements." },
  { code: "02", title: "Cutting", description: "Rolls are cut to the specified bag dimensions." },
  { code: "03", title: "Printing", description: "Logos, brand colours and designs are printed onto the material." },
  { code: "04", title: "Bag Formation", description: "Panels are folded and formed into the bag structure." },
  { code: "05", title: "Handle / Finishing", description: "Handles are fixed and edges are finished." },
  { code: "06", title: "Quality Inspection", description: "Bags are checked for print accuracy, strength and consistency." },
  { code: "07", title: "Packing", description: "Finished bags are counted and packed for dispatch." },
  { code: "08", title: "Dispatch", description: "Orders are dispatched to Faridabad and Delhi-NCR businesses." },
];
