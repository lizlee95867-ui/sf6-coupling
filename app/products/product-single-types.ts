export type ProductSingle = {
  slug: string;
  folder: string;
  model: string;
  name: string;
  category: string;
  tag: string;
  description: string;
  images: string[];
  imageLabels?: string[];
  cataloguePdf?: string;
  keySpecifications: string[][];
  specifications: string[][];
  applications: string[];
  features: string[];
  overview: string[];
  faq: string[][];
};
