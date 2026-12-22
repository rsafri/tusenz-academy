import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { activeBillingProvider } from './billingService';
import { DEFAULT_OFFERINGS, hasFeatureAccess } from './featureConfig';
import {
  EntitlementState,
  FeatureKey,
  PlanTier,
  PurchaseResult,
  SubscriptionOffering,
} from './types';

interface EntitlementContextValue {
  entitlement: EntitlementState;
  isPro: boolean;
  isLoading: boolean;
  offerings: SubscriptionOffering[];
  canUseFeature: (feature: FeatureKey) => boolean;
  paywallVisible: boolean;
  paywallReasonFeature: FeatureKey | null;
  openPaywall: (feature?: FeatureKey) => void;
  closePaywall: () => void;
  purchasePlan: (sku: string) => Promise<PurchaseResult>;
  restorePurchases: () => Promise<PurchaseResult>;
  setDemoTier: (tier: PlanTier) => Promise<void>;
  supportsDemoToggle: boolean;
}

const EntitlementContext = createContext<EntitlementContextValue | undefined>(
  undefined
);

const INITIAL_STATE: EntitlementState = {
  tier: 'free',
  activeSku: null,
  expiresAt: null,
  source: 'local_demo',
};

export const EntitlementProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [entitlement, setEntitlement] = useState<EntitlementState>(INITIAL_STATE);
  const [offerings, setOfferings] = useState<SubscriptionOffering[]>(DEFAULT_OFFERINGS);
  const [isLoading, setIsLoading] = useState(true);
  const [paywallVisible, setPaywallVisible] = useState(false);
  const [paywallReasonFeature, setPaywallReasonFeature] = useState<FeatureKey | null>(
    null
  );

  useEffect(() => {
    let mounted = true;
    async function hydrate() {
      try {
        const [loadedEntitlement, loadedOfferings] = await Promise.all([
          activeBillingProvider.getEntitlement(),
          activeBillingProvider.getOfferings(),
        ]);
        if (mounted) {
          setEntitlement(loadedEntitlement);
          setOfferings(loadedOfferings);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }
    hydrate();
    return () => {
      mounted = false;
    };
  }, []);

  const canUseFeature = useCallback(
    (feature: FeatureKey) => hasFeatureAccess(entitlement.tier, feature),
    [entitlement.tier]
  );

  const openPaywall = useCallback((feature?: FeatureKey) => {
    setPaywallReasonFeature(feature ?? null);
    setPaywallVisible(true);
  }, []);

  const closePaywall = useCallback(() => {
    setPaywallVisible(false);
    setPaywallReasonFeature(null);
  }, []);

  const purchasePlan = useCallback(async (sku: string): Promise<PurchaseResult> => {
    const result = await activeBillingProvider.purchase(sku);
    setEntitlement(result.entitlement);
    if (result.success) {
      setPaywallVisible(false);
      setPaywallReasonFeature(null);
    }
    return result;
  }, []);

  const restorePurchases = useCallback(async (): Promise<PurchaseResult> => {
    const result = await activeBillingProvider.restorePurchases();
    setEntitlement(result.entitlement);
    if (result.success) {
      setPaywallVisible(false);
    }
    return result;
  }, []);

  const setDemoTier = useCallback(async (tier: PlanTier) => {
    if (!activeBillingProvider.setDemoTier) {
      return;
    }
    const updated = await activeBillingProvider.setDemoTier(tier);
    setEntitlement(updated);
  }, []);

  const value = useMemo<EntitlementContextValue>(
    () => ({
      entitlement,
      isPro: entitlement.tier === 'pro',
      isLoading,
      offerings,
      canUseFeature,
      paywallVisible,
      paywallReasonFeature,
      openPaywall,
      closePaywall,
      purchasePlan,
      restorePurchases,
      setDemoTier,
      supportsDemoToggle: typeof activeBillingProvider.setDemoTier === 'function',
    }),
    [
      entitlement,
      isLoading,
      offerings,
      canUseFeature,
      paywallVisible,
      paywallReasonFeature,
      openPaywall,
      closePaywall,
      purchasePlan,
      restorePurchases,
      setDemoTier,
    ]
  );

  return (
    <EntitlementContext.Provider value={value}>
      {children}
    </EntitlementContext.Provider>
  );
};

export function useEntitlement(): EntitlementContextValue {
  const ctx = useContext(EntitlementContext);
  if (!ctx) {
    throw new Error('useEntitlement must be used inside EntitlementProvider');
  }
  return ctx;
}
