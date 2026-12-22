import { DEFAULT_OFFERINGS } from './featureConfig';
import {
  BillingProvider,
  EntitlementState,
  PurchaseResult,
  SubscriptionOffering,
} from './types';

/**
 * Drop-in adapter template for RevenueCat (Google Play Billing + Apple App Store IAP).
 *
 * When you are ready to launch paid Pro plans in production:
 * 1. Install: `npx expo install react-native-purchases` (requires an Expo Development Build / EAS Build).
 * 2. Create products in Google Play Console & App Store Connect matching the SKUs in `featureConfig.ts`.
 * 3. Configure an entitlement named `"pro"` in RevenueCat Dashboard.
 * 4. Fill in the SDK calls below and switch `activeBillingProvider` in `billingService.ts`.
 */
export function createRevenueCatProvider(_apiKey: string): BillingProvider {
  const freeState: EntitlementState = {
    tier: 'free',
    activeSku: null,
    expiresAt: null,
    source: 'play_store',
  };

  return {
    id: 'revenuecat',

    async getEntitlement(): Promise<EntitlementState> {
      // TODO: Replace with:
      // const info = await Purchases.getCustomerInfo();
      // const pro = info.entitlements.active['pro'];
      // return pro
      //   ? { tier: 'pro', activeSku: pro.productIdentifier, expiresAt: pro.expirationDate, source: 'play_store' }
      //   : freeState;
      return freeState;
    },

    async getOfferings(): Promise<SubscriptionOffering[]> {
      // TODO: Map `Purchases.getOfferings()` packages into SubscriptionOffering[]
      return DEFAULT_OFFERINGS;
    },

    async purchase(_sku: string): Promise<PurchaseResult> {
      // TODO: Call `Purchases.purchasePackage(pkg)` and return updated EntitlementState
      return {
        success: false,
        entitlement: freeState,
        message:
          'Store billing is not configured yet. Connect RevenueCat keys in src/billing/billingService.ts.',
      };
    },

    async restorePurchases(): Promise<PurchaseResult> {
      // TODO: Call `Purchases.restorePurchases()`
      return {
        success: false,
        entitlement: freeState,
        message: 'Store restore requires RevenueCat / Play Billing configuration.',
      };
    },
  };
}
