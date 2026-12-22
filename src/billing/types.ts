export type PlanTier = 'free' | 'pro';

/**
 * Every monetizable capability in Tusenz Academy is keyed here.
 * Adding a new Pro feature later is as simple as adding a key here
 * and updating `FEATURE_CONFIG` in featureConfig.ts.
 */
export type FeatureKey =
  | 'PRO_TOPICS'
  | 'PRO_FORMULAS'
  | 'TIMED_MOCK_EXAMS'
  | 'STEP_BY_STEP_SOLUTIONS'
  | 'UNLIMITED_BOOKMARKS';

export interface EntitlementState {
  tier: PlanTier;
  activeSku: string | null;
  expiresAt: string | null; // ISO timestamp or null for lifetime / free
  source: 'local_demo' | 'app_store' | 'play_store' | 'manual_grant';
}

export interface SubscriptionOffering {
  sku: string;
  title: string;
  subtitle: string;
  priceLkr: string;
  priceUsd: string;
  billingCycle: 'monthly' | 'term' | 'lifetime';
  badge?: string;
}

export interface PurchaseResult {
  success: boolean;
  entitlement: EntitlementState;
  message?: string;
}

/**
 * Pluggable billing contract.
 * Swap `localBillingProvider` for `revenueCatBillingProvider` (or Play/StoreKit)
 * inside `billingService.ts` without changing any screen or UI component.
 */
export interface BillingProvider {
  readonly id: string;
  getEntitlement(): Promise<EntitlementState>;
  getOfferings(): Promise<SubscriptionOffering[]>;
  purchase(sku: string): Promise<PurchaseResult>;
  restorePurchases(): Promise<PurchaseResult>;
  /** Optional dev/demo helper for previewing Free vs Pro before store review */
  setDemoTier?(tier: PlanTier): Promise<EntitlementState>;
}
