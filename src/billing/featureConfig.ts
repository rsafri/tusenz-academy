import { hasAdvancedLevelsEnabled } from '../config/catalog';
import { FeatureKey, PlanTier, SubscriptionOffering } from './types';

export const FREE_TIER_LIMITS = {
  maxBookmarks: 5,
} as const;

export interface FeatureMeta {
  key: FeatureKey;
  title: string;
  description: string;
  requiredTier: PlanTier;
}

const advancedLevelsActive = hasAdvancedLevelsEnabled();

/**
 * Central feature gate matrix.
 * To move any feature from Pro to Free (e.g., for an exam-season promo)
 * or from Free to Pro, change `requiredTier` right here.
 */
export const FEATURE_MATRIX: Record<FeatureKey, FeatureMeta> = {
  PRO_TOPICS: {
    key: 'PRO_TOPICS',
    title: advancedLevelsActive
      ? 'A/L, AS & IAL Advanced Units'
      : 'Extended O/L & IGCSE Pro Units',
    description: advancedLevelsActive
      ? 'Unlock Sri Lanka A/L Combined Maths, Cambridge 9709, and Edexcel IAL modules.'
      : 'Unlock exam-focused Grades 6–9 enrichment, GCE O/L & IGCSE Extended lessons.',
    requiredTier: 'pro',
  },
  PRO_FORMULAS: {
    key: 'PRO_FORMULAS',
    title: advancedLevelsActive
      ? 'Advanced Formula Packs'
      : 'Pro Formula Sheets',
    description: advancedLevelsActive
      ? 'Calculus rules, Binomial & Maclaurin series, Mechanics & Statistics sheets.'
      : 'Circle theorems, 3D cone & sphere mensuration, Sine Rule, and full O/L & IGCSE sheets.',
    requiredTier: 'pro',
  },
  TIMED_MOCK_EXAMS: {
    key: 'TIMED_MOCK_EXAMS',
    title: 'Timed Exam Sprints',
    description:
      'Practice under real exam countdown pressure with instant accuracy tracking.',
    requiredTier: 'pro',
  },
  STEP_BY_STEP_SOLUTIONS: {
    key: 'STEP_BY_STEP_SOLUTIONS',
    title: 'Exam-Style Worked Solutions',
    description:
      'See full line-by-line examiner working for every quiz question and Part II worked example.',
    requiredTier: 'pro',
  },
  UNLIMITED_BOOKMARKS: {
    key: 'UNLIMITED_BOOKMARKS',
    title: 'Unlimited Saved Topics',
    description: `Free plan saves up to ${FREE_TIER_LIMITS.maxBookmarks} revision bookmarks. Pro removes the cap.`,
    requiredTier: 'pro',
  },
};

/**
 * Placeholder offerings tailored for Tusenz Academy students (LKR + international USD).
 * Replace SKUs with your real Google Play Console / App Store Connect product IDs later.
 */
export const DEFAULT_OFFERINGS: SubscriptionOffering[] = [
  {
    sku: 'tusenz_pro_term_pass',
    title: 'Exam Term Pass (4 Months)',
    subtitle: 'Full access across Local, Cambridge & Edexcel',
    priceLkr: 'LKR 1,900',
    priceUsd: '$5.99',
    billingCycle: 'term',
    badge: 'MOST POPULAR',
  },
  {
    sku: 'tusenz_pro_monthly',
    title: 'Monthly Pro',
    subtitle: 'Flexible monthly study pass, cancel anytime',
    priceLkr: 'LKR 650 / mo',
    priceUsd: '$1.99 / mo',
    billingCycle: 'monthly',
  },
  {
    sku: 'tusenz_pro_lifetime',
    title: 'Full Syllabus Unlock',
    subtitle: 'One-time purchase for all current & future offline packs',
    priceLkr: 'LKR 4,900',
    priceUsd: '$14.99',
    billingCycle: 'lifetime',
    badge: 'BEST VALUE',
  },
];

export function hasFeatureAccess(tier: PlanTier, feature: FeatureKey): boolean {
  const meta = FEATURE_MATRIX[feature];
  if (meta.requiredTier === 'free') {
    return true;
  }
  return tier === 'pro';
}
