# Tusenz Academy — Sense of Knowledge

A lightweight, offline-first React Native (Expo + TypeScript) Mathematics mobile app created by **Rifas Safri** for **Tusenz Academy**, covering:

- **Sri Lanka Local Syllabus** — GCE O/L (Grades 10–11) & GCE A/L Combined Mathematics (Pure & Applied)
- **Cambridge (CAIE)** — IGCSE Mathematics (0580) & AS / A Level Mathematics (9709)
- **Pearson Edexcel** — International GCSE Mathematics A (4MA1) & International A Level (IAL)

Built with a clean, pluggable **Free vs. Pro** architecture so you can launch lightweight and free today, then connect Google Play Billing / Apple App Store IAP (e.g., via RevenueCat) later without rewriting screens.

## Quick Start

```bash
npm install
npm run start     # Scan QR with Expo Go on Android/iOS
npm run android   # Launch on Android emulator/device
npm run ios       # Launch on iOS simulator (macOS)
npm run web       # Preview in browser
```

## Free vs. Pro Architecture

All monetization logic is isolated under `src/billing/`:

| File | Responsibility |
| --- | --- |
| `src/billing/featureConfig.ts` | Single source of truth for `FEATURE_MATRIX`, Free tier limits (`maxBookmarks: 5`), and plan offerings (LKR & USD). |
| `src/billing/types.ts` | `BillingProvider` interface & `FeatureKey` union. |
| `src/billing/localBillingProvider.ts` | Offline-first default provider persisted in `AsyncStorage`, including a **Preview Mode** toggle in Profile so you can test Free and Pro right away. |
| `src/billing/revenueCatAdapter.ts` | Drop-in template for `react-native-purchases` (Google Play & App Store). |
| `src/billing/billingService.ts` | Single export (`activeBillingProvider`) to swap from local preview to real store IAP. |
| `src/components/ProGate.tsx` | Reusable wrapper that renders Pro content or an upgrade prompt. |

### How to Move Any Feature Between Free and Pro

1. **Global feature flags**: Edit `requiredTier` (`'free' | 'pro'`) in `src/billing/featureConfig.ts`.
2. **Individual topics or worked examples**: Toggle `isPro: true | false` in `src/data/topics.ts`.
3. **Individual formulas**: Toggle `isPro: true | false` in `src/data/formulas.ts`.

### Connecting Real Payments Later (Google Play / App Store)

1. Install RevenueCat: `npx expo install react-native-purchases` (with Expo EAS Build).
2. Create matching product SKUs in Google Play Console & App Store Connect (`tusenz_pro_term_pass`, `tusenz_pro_monthly`, `tusenz_pro_lifetime`).
3. Complete the SDK calls in `src/billing/revenueCatAdapter.ts`.
4. Swap `activeBillingProvider` in `src/billing/billingService.ts`.

## Scalable Curriculum Catalog (`src/config/catalog.ts`)

Subjects, academic levels, syllabuses, and study mediums are controlled from a single config file — `src/config/catalog.ts` — using `enabled: boolean` flags so you can expand the app without rewriting screens:

| Config Array | Items & Default State |
| --- | --- |
| `SUBJECTS` | `maths` (`enabled: true`), `it` (`enabled: false`), `science` (`enabled: false`) |
| `LEVELS` | `lower_secondary` — Grades 6–9 (`enabled: true`), `ol_igcse` — O/L & IGCSE (`enabled: true`), `ias_ial` — Cambridge AS/A Level & Edexcel IAS/IAL (`enabled: false`), `local_al` — Sri Lanka GCE A/L (`enabled: false`) |
| `SYLLABUS_CATALOG` | `local_sl`, `cambridge`, `edexcel` (all `enabled: true`) |
| `MEDIUMS` | `en` — English, `ta` — Tamil, `si` — Sinhala (all `enabled: true`) |

### How to Enable New Subjects, Levels, or Mediums

1. Open `src/config/catalog.ts` and flip `enabled: false` to `enabled: true` on any entry (for example, `it`, `science`, `ias_ial`, or `local_al`).
2. **Automatic UI adaptation**:
   - **Subject selector**: Automatically hidden while only one subject (`maths`) is enabled, and automatically appears on Learn, Formulas, and Practice screens as soon as a second subject is enabled.
   - **Level filters & A/L content**: Existing A/L & IAL topics, formulas, and quizzes are already tagged with `levelId: 'local_al'` or `'ias_ial'` and stay safely hidden while disabled — flipping `enabled: true` immediately activates them.
   - **Medium filter**: Learn and Formulas screens dynamically render `All` plus every enabled medium (`English | Tamil | Sinhala`).
3. To add a brand-new subject, level, or medium ID, add its union member in `src/types/curriculum.ts` and add its entry to `src/config/catalog.ts`.

## Adding More Lessons & Questions

Tag every item with `subjectId`, `levelId`, `syllabusId` (or `syllabusIds`), and `medium` (`'en' | 'ta' | 'si'`):

- **Topics & Worked Examples**: Add entries to `src/data/topics.ts`
- **Practice Quizzes**: Add entries to `src/data/quizzes.ts`
- **Offline Formulas**: Add entries to `src/data/formulas.ts` (include a valid KaTeX `latex` string)

Run `npm run typecheck && npm test` to validate catalog metadata, quiz references, and KaTeX LaTeX rendering.
