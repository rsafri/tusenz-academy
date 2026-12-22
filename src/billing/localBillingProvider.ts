import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_OFFERINGS } from './featureConfig';
import {
  BillingProvider,
  EntitlementState,
  PlanTier,
  PurchaseResult,
  SubscriptionOffering,
} from './types';

const ENTITLEMENT_STORAGE_KEY = '@tusenz_academy/entitlement_v1';

const DEFAULT_FREE_ENTITLEMENT: EntitlementState = {
  tier: 'free',
  activeSku: null,
  expiresAt: null,
  source: 'local_demo',
};

/**
 * Offline-first local billing provider.
 * Stores entitlements in AsyncStorage so the entire Free vs. Pro UX
 * can be tested cleanly without requiring store credentials during development.
 */
export const localBillingProvider: BillingProvider = {
  id: 'local_demo',

  async getEntitlement(): Promise<EntitlementState> {
    try {
      const raw = await AsyncStorage.getItem(ENTITLEMENT_STORAGE_KEY);
      if (!raw) {
        return DEFAULT_FREE_ENTITLEMENT;
      }
      const parsed = JSON.parse(raw) as EntitlementState;
      if (parsed.tier === 'pro' || parsed.tier === 'free') {
        return parsed;
      }
      return DEFAULT_FREE_ENTITLEMENT;
    } catch {
      return DEFAULT_FREE_ENTITLEMENT;
    }
  },

  async getOfferings(): Promise<SubscriptionOffering[]> {
    return DEFAULT_OFFERINGS;
  },

  async purchase(sku: string): Promise<PurchaseResult> {
    const offering = DEFAULT_OFFERINGS.find((o) => o.sku === sku);
    const expiresAt =
      offering?.billingCycle === 'lifetime'
        ? null
        : new Date(
            Date.now() +
              (offering?.billingCycle === 'term' ? 120 : 30) * 24 * 60 * 60 * 1000
          ).toISOString();

    const entitlement: EntitlementState = {
      tier: 'pro',
      activeSku: sku,
      expiresAt,
      source: 'local_demo',
    };

    await AsyncStorage.setItem(ENTITLEMENT_STORAGE_KEY, JSON.stringify(entitlement));

    return {
      success: true,
      entitlement,
      message: `Tusenz Pro (${offering?.title ?? sku}) unlocked in preview mode.`,
    };
  },

  async restorePurchases(): Promise<PurchaseResult> {
    const current = await this.getEntitlement();
    return {
      success: current.tier === 'pro',
      entitlement: current,
      message:
        current.tier === 'pro'
          ? 'Your Tusenz Pro access is active on this device.'
          : 'No active Pro purchase found on this device.',
    };
  },

  async setDemoTier(tier: PlanTier): Promise<EntitlementState> {
    const entitlement: EntitlementState =
      tier === 'pro'
        ? {
            tier: 'pro',
            activeSku: 'tusenz_pro_term_pass',
            expiresAt: null,
            source: 'local_demo',
          }
        : DEFAULT_FREE_ENTITLEMENT;

    await AsyncStorage.setItem(ENTITLEMENT_STORAGE_KEY, JSON.stringify(entitlement));
    return entitlement;
  },
};
