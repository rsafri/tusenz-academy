import { localBillingProvider } from './localBillingProvider';
import { BillingProvider } from './types';

/**
 * Single swap point for monetization.
 *
 * Right now this uses `localBillingProvider` (100% offline, zero store setup required).
 * Later, swap this single export to `createRevenueCatProvider(apiKey)` or your
 * own backend-verified billing provider—no UI screens need to change.
 */
export const activeBillingProvider: BillingProvider = localBillingProvider;
