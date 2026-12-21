export type CategoryId = 'all' | 'tees' | 'hoodies' | 'sweatshirts' | 'zip' | 'longsleeves';

export type FitType = 'all' | 'boxy' | 'oversize' | 'regular';

export type SizeCode = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductColor {
  id: string;
  name: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  fit: Exclude<FitType, 'all'>;
  fitLabel: string;
  price: number;
  densityGsm: number;
  composition: string;
  summary: string;
  details: string[];
  sizes: SizeCode[];
  colors: ProductColor[];
  isFeatured?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  colorId: string;
  colorName: string;
  size: SizeCode;
  price: number;
  image: string;
  quantity: number;
}

export interface Collaboration {
  id: string;
  partner: string;
  sector: string;
  year: string;
  garment: string;
  quantity: string;
  density: string;
  summary: string;
  outcome: string;
}

export type ContactChannelId = 'telegram' | 'whatsapp' | 'vk' | 'phone' | 'form';

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  handle: string;
  responseTime: string;
  actionLabel: string;
  href: string;
  inputLabel: string;
  inputPlaceholder: string;
  description: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  itemsSummary: string;
  status: string;
  warrantyUntil: string;
}
