import { Category } from '@/types';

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

export const CATEGORY_DIVISIONS: CategoryDivision[] = [
  {
    id: 'electrical',
    code: 'DIV-01',
    name: 'Electrical Equipment & Supplies',
    slug: 'electrical-equipment',
    categoryKey: 'Electrical Equipment & Supplies',
    iconName: 'zap',
    accentBadge: 'Power Distribution & Circuit Protection',
    description:
      'DIN-rail miniature and molded-case circuit breakers, AC/DC coil contactors, industrial switching power supplies, and panel distribution hardware.',
    specsHighlight: ['IEC / UL Rated', 'Up to 25kA Breaking', 'DIN-Rail & Panel Mount'],
    subcategories: [
      { label: 'Circuit Breakers (MCB)', searchKeyword: 'MCB' },
      { label: 'Molded Case (MCCB)', searchKeyword: 'MCCB' },
      { label: 'Industrial Contactors', searchKeyword: 'Contactor' },
      { label: 'DIN-Rail SMPS', searchKeyword: 'SMPS' },
      { label: 'Safety & Overload Relays', searchKeyword: 'Relay' },
    ],
    topBrands: ['Schneider Electric', 'ABB', 'Siemens', 'Eaton', 'Mean Well', 'Phoenix Contact'],
  },
  {
    id: 'automation',
    code: 'DIV-02',
    name: 'Industrial Automation & Motion Control',
    slug: 'industrial-automation-motion-control',
    categoryKey: 'Industrial Automation & Motion Control',
    iconName: 'cpu',
    accentBadge: 'PLCs, VFDs, Servos & Field Sensing',
    description:
      'Factory-sealed programmable logic controllers, vector variable frequency drives, AC servo motors, and shielded inductive proximity sensors.',
    specsHighlight: ['EtherNet/IP & PROFINET', 'Closed-Loop Vector', 'IP67 Field Sensors'],
    subcategories: [
      { label: 'PLC Controllers', searchKeyword: 'PLC' },
      { label: 'VFD Motor Drives', searchKeyword: 'Drive' },
      { label: 'AC Servo Motors', searchKeyword: 'Servo' },
      { label: 'Proximity Sensors', searchKeyword: 'Sensor' },
      { label: 'Micro PLCs & I/O', searchKeyword: 'Micro' },
    ],
    topBrands: ['Siemens', 'Allen-Bradley', 'Omron', 'Mitsubishi', 'Delta', 'Yaskawa'],
  },
  {
    id: 'test-measurement',
    code: 'DIV-03',
    name: 'Test & Measurement Equipment',
    slug: 'test-and-measurement',
    categoryKey: 'Test & Measurement',
    iconName: 'gauge',
    accentBadge: 'NIST-Traceable Lab & Field Diagnostics',
    description:
      'Calibrated True-RMS industrial multimeters, 4-channel digital storage oscilloscopes, infrared MSX thermal cameras, and documenting loop calibrators.',
    specsHighlight: ['CAT III / CAT IV Safety', 'NIST / ISO Calibrated', 'MSX Thermal Diagnostics'],
    subcategories: [
      { label: 'Digital Oscilloscopes', searchKeyword: 'Oscilloscope' },
      { label: 'True-RMS Multimeters', searchKeyword: 'Multimeter' },
      { label: 'Thermal Cameras', searchKeyword: 'Thermal' },
      { label: 'Loop Calibrators', searchKeyword: 'Calibrator' },
    ],
    topBrands: ['Fluke', 'Keysight', 'FLIR'],
  },
];
