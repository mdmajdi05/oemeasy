import type { CanonicalCategorySlug } from '@/lib/category-routes';
import type { Category, SvgType } from './product.types';

export interface AboutMetric {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
}

export interface GlobalHub {
  id: string;
  city: string;
  country: string;
  flag: string;
  focus: string;
  dispatchWindow: string;
}

export interface StandForPillar {
  num: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  iconName: 'microscope' | 'layers' | 'award' | 'shield';
}

export interface WhyChooseItem {
  id: string;
  title: string;
  metric: string;
  description: string;
  iconName: 'zap' | 'handshake' | 'search' | 'globe' | 'filecheck' | 'repeat';
}

export interface ComparisonRow {
  feature: string;
  oemeasy: string;
  traditional: string;
}

export type BlogCategory =
  | 'PLC & Automation'
  | 'Electrical Protection'
  | 'Test & Calibration'
  | 'Procurement & OEM';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  checklist?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  readTime: string;
  publishedAt: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  svgPreview: SvgType;
  productCategory: Category;
  relatedMpns: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
}

export interface BrandCatalogItem {
  name: string;
  slug: string;
  image: string;
  category: string;
  categorySlug: CanonicalCategorySlug;
  country: string;
  flag: string;
  badge: string;
  description: string;
  popularParts: string[];
}

export interface SubcategoryLink {
  label: string;
  searchKeyword: string;
}

export interface CategoryDivision {
  id: string;
  code: string;
  name: string;
  slug: string;
  categoryKey: Category;
  iconName: 'zap' | 'cpu' | 'gauge';
  accentBadge: string;
  description: string;
  specsHighlight: string[];
  subcategories: SubcategoryLink[];
  topBrands: string[];
}

export interface ChatbotOption {
  id: string;
  label: string;
  kind: 'node' | 'link' | 'whatsapp' | 'phone';
  /** Target node ID (`node`), Next.js route (`link`), or unused for dynamic `whatsapp`/`phone`. */
  target?: string;
}

export interface ChatbotNode {
  id: string;
  question: string;
  options: ChatbotOption[];
}

export interface ChatbotLeadPayload {
  name: string;
  email: string;
  phone: string;
  requirement: string;
  selectedNotes: string[];
}

export interface ContactOffice {
  id: string;
  title: string;
  address: string;
}

export interface WhyChooseContactItem {
  id: string;
  title: string;
  description: string;
  iconName: 'shield' | 'truck' | 'headphones' | 'globe';
}

export interface ContactDetails {
  phoneDisplay: string;
  phoneHref: string;
  phoneHours: string;
  whatsappDisplay: string;
  whatsappHref: string;
  whatsappSubtitle: string;
  primaryEmail: string;
  ccEmails: string[];
  emailSubtitle: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  flag: string;
  rating: number;
  verifiedPart: string;
  category: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TrustStatItem {
  id: string;
  value: number;
  decimals?: number;
  suffix: string;
  label: string;
  sublabel: string;
  accent: 'blue' | 'emerald' | 'amber' | 'indigo';
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  tag: string;
  iconName: 'search' | 'sliders' | 'shield' | 'truck';
}
