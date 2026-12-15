import homeJson from '@/data/home.json';
import type {
  FaqItem,
  HowItWorksStep,
  TestimonialItem,
  TrustStatItem,
} from '@/types/data.types';

export type { FaqItem, HowItWorksStep, TestimonialItem, TrustStatItem };

interface HomeJsonPayload {
  testimonials: TestimonialItem[];
  faqItems: FaqItem[];
  trustStats: TrustStatItem[];
  trustedSectors: string[];
  howItWorksSteps: HowItWorksStep[];
}

const typedHome = homeJson as HomeJsonPayload;

export const TESTIMONIALS: TestimonialItem[] = typedHome.testimonials;
export const FAQ_ITEMS: FaqItem[] = typedHome.faqItems;
export const TRUST_STATS: TrustStatItem[] = typedHome.trustStats;
export const TRUSTED_SECTORS: string[] = typedHome.trustedSectors;
export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = typedHome.howItWorksSteps;
