export interface RfqLineItem {
  id: string;
  mpn: string;
  brand: string;
  quantity: number;
  condition: string;
}

export interface SampleBomPreset {
  id: string;
  label: string;
  items: Omit<RfqLineItem, 'id'>[];
}

export const RFQ_CONDITIONS: string[] = [
  'Any Verified Condition',
  'New - Factory Sealed Only',
  'New - Open Box OK',
  'Bench-Tested Refurbished OK',
];

export const RFQ_URGENCIES: string[] = [
  'Critical Line-Down (24h Air Cargo)',
  'Standard Scheduled Dispatch (3–5 Days)',
  'Planned Overhaul / Blanket Order (2+ Weeks)',
];

export const SAMPLE_BOM_PRESETS: SampleBomPreset[] = [
  {
    id: 'plc-cell',
    label: 'PLC Automation Cell BOM',
    items: [
      {
        mpn: '6ES7214-1AG40-0XB0',
        brand: 'Siemens',
        quantity: 4,
        condition: 'New - Factory Sealed Only',
      },
      {
        mpn: '25B-D6P0N104',
        brand: 'Allen-Bradley',
        quantity: 2,
        condition: 'Any Verified Condition',
      },
      {
        mpn: 'E2E-X5ME1-2M',
        brand: 'Omron',
        quantity: 12,
        condition: 'New - Factory Sealed Only',
      },
    ],
  },
  {
    id: 'switchgear-panel',
    label: '400V Switchgear Panel BOM',
    items: [
      {
        mpn: 'A9F74332',
        brand: 'Schneider Electric',
        quantity: 15,
        condition: 'New - Factory Sealed Only',
      },
      {
        mpn: '1SBL297001R1300',
        brand: 'ABB',
        quantity: 6,
        condition: 'Any Verified Condition',
      },
      {
        mpn: 'NDR-240-24',
        brand: 'Mean Well',
        quantity: 8,
        condition: 'New - Open Box OK',
      },
    ],
  },
];
