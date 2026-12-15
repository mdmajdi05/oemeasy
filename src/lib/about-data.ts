import aboutJson from '@/data/about.json';
import type {
  AboutMetric,
  ComparisonRow,
  GlobalHub,
  StandForPillar,
  WhyChooseItem,
} from '@/types/data.types';

export type {
  AboutMetric,
  ComparisonRow,
  GlobalHub,
  StandForPillar,
  WhyChooseItem,
};

interface AboutJsonPayload {
  metrics: AboutMetric[];
  globalHubs: GlobalHub[];
  whatWeStandFor: StandForPillar[];
  whyChooseItems: WhyChooseItem[];
  comparisonRows: ComparisonRow[];
}

const typedAbout = aboutJson as AboutJsonPayload;

export const ABOUT_METRICS: AboutMetric[] = typedAbout.metrics;
export const GLOBAL_HUBS: GlobalHub[] = typedAbout.globalHubs;
export const WHAT_WE_STAND_FOR: StandForPillar[] = typedAbout.whatWeStandFor;
export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = typedAbout.whyChooseItems;
export const COMPARISON_ROWS: ComparisonRow[] = typedAbout.comparisonRows;
