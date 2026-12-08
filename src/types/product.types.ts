export type Category =
  | 'Electrical Equipment & Supplies'
  | 'Industrial Automation & Motion Control'
  | 'Test & Measurement'
  | 'Test & Measurement Equipment';

export type BuyingFormat = 'Buy It Now' | 'Auction' | 'Make an Offer';

export type Condition =
  | 'New - Factory Sealed'
  | 'New - Open Box'
  | 'Seller Refurbished'
  | 'Used'
  | 'Used - Tested';

export type SvgType =
  | 'mcb'
  | 'contactor'
  | 'smps'
  | 'mccb'
  | 'plc'
  | 'vfd'
  | 'sensor'
  | 'servo'
  | 'multimeter'
  | 'oscilloscope'
  | 'thermal'
  | 'calibrator';

export interface Product {
  id: number;
  slug?: string;
  title: string;
  mpn: string;
  brand: string;
  category: Category;
  condition: Condition;
  buyingFormat: BuyingFormat;
  price: number;
  shipping: string;
  seller: string;
  sellerFeedback: string;
  location: string;
  svgType: SvgType;
  image?: string;
  warranty: string;
  datasheet: string;
  specs: Record<string, string>;
  isDeal?: boolean;
  bids?: number;
  timeLeft?: string;
  minimumBid?: number;
}
