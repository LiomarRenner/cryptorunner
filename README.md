# Cryptorunner

A design-system playground for a crypto app UI, built with React Native and Expo Router.

The goal of this project is to explore UI composition: theme tokens, small reusable components and an animated segmented control. It is not a working exchange. Market data is mocked on purpose and served through a service interface, so a real API could replace it without touching the screens.

**Status:** work in progress.

## Visual direction

The look is inspired by cyberpunk aesthetics and *Blade Runner*: near-black surfaces (`#0A0A0A`), a neon lime accent (`#BCFF31`) for gains and primary actions, and a coral red (`#FF4D4F`) for losses. The palette lives in `theme/themes.ts` as raw colors, with semantic tokens (`gain`, `loss`, `text_muted`, …) referencing them. The app is dark only.

Text uses [Space Grotesk](https://github.com/floriankarsten/space-grotesk), a descendant of Space Mono, through a small set of shared text styles in `theme/text.ts`. Prices and percentages use tabular digits so columns line up.

## Accessibility

- Contrast is checked by unit tests against WCAG 2.x: text on the gain, loss and coin badges at AA (4.5:1), and allocation colors and inactive tab icons at 3:1 against their background.
- Large text: checked on the Android emulator (Pixel 7, API 36) at 200% font size. Prices, changes and segment labels stay on one line and shrink to fit; other text wraps.
- Bold Text steps every text style up one weight, on iOS and on Android 12+. React Native 0.79 reads the setting only on iOS, so a small local module (`modules/bold-text`) reads Android's `fontWeightAdjustment`; it can go once React Native exposes the setting on Android ([react-native#59176](https://github.com/react/react-native/pull/59176)). Expo Go and web keep the regular weights.

## What is in place

- **Home**: an Exchange / Wallet toggle.
  - *Exchange* shows a market list (pair, 24h volume, last price, change) with a Popular / Winners / Losers filter.
  - *Wallet* shows a mocked portfolio: total balance and change, an allocation bar with a legend, and the list of holdings, largest first. Totals and allocation are computed from the holdings; each coin keeps one color across the bar, the legend and a ring around its badge.
  - Both views have loading, error-with-retry and content states.
- **Wallet tab**: a static sign-up screen (sign-up button, social login icons, log-in link). The buttons are not wired to any flow.
- **Market** and **Analytics**: not built yet; each shows a "Coming soon" state.
- A floating tab bar and a shared header.

## Stack

- React Native 0.79 with Expo SDK 53 and Expo Router (file-based routing, typed routes)
- TypeScript (strict)
- React Native Reanimated for the segmented control indicator
- FlashList for the market and holdings lists
- Vitest for unit tests of pure functions

## Project structure

```
app/                 Expo Router routes
  _layout.tsx        Root stack, gesture handler, status bar; loads the fonts behind the splash screen
  (tabs)/            Tab navigator and the four tab screens
components/          Reusable UI (AssetRow, CoinBadge, LoadState, WalletOverview, ComingSoon, SegmentedToggle, Box, BaseIcon, core/CContainer)
hooks/               Data hooks (useHome, useWallet, the generic useLoadable) and useTextStyles, which shares the text styles and follows Bold Text
services/            MarketService interface and its mock implementation
mocks/               Static mock data used by the mock service
types/               Domain and shared types
utils/               Pure helpers (formatting, category split, wallet totals and allocation, coin badges, WCAG contrast), with their unit tests next to them
theme/themes.ts      Design tokens: a raw palette, semantic colors that reference it, a numeric spacing scale, font sizes and shape
theme/fonts.ts       Font family per weight, and the Bold Text weight step
theme/text.ts        Shared text styles (label, body, title, value, balance, …)
theme/bold-text.ts   Where the Bold Text setting is read on each platform
modules/bold-text/   Local Expo module (Android) that reads the Bold text setting
```

### Swapping the data source

Screens never import mock data directly. `services/market-service.ts` exports a single `marketService` object typed as `MarketService`, created by a factory function:

```ts
export const marketService: MarketService = createMockMarketService();
```

Pointing the app at a real backend means writing another factory that returns a `MarketService` object (for example `createApiMarketService()`) and changing that line. `createMockMarketService` also takes `latencyMs` and `shouldFail` options, which help when working on the loading and error states.

## Running locally

Requirements: Node.js 20.19.4 or newer on the 20 line, or 22.12 or newer (see `engines` in `package.json`).

```bash
npm install
npm start
```

`npm start` runs the Expo dev server; `npm run ios`, `npm run android` and `npm run web` start it for a specific platform (Expo Go on mobile). For a development build with the native modules linked, use `npx expo run:android` or `npx expo run:ios`.

Verified running on the iOS simulator (iPhone 17 Pro, Expo Go) and on the Android emulator (Pixel 7, API 36) in a development build (`npx expo run:android`, which generates the ignored `android/` folder). The web bundle builds with `npx expo export --platform web` but has not been run in a browser.

## Scripts

| Script            | What it does                         |
| ----------------- | ------------------------------------ |
| `npm start`       | Start the Expo dev server            |
| `npm run ios`     | Start and open the iOS simulator     |
| `npm run android` | Start and open the Android emulator  |
| `npm run web`     | Start the dev server for the web     |
| `npm test`        | Run the Vitest unit tests once       |
| `npm run lint`    | Run ESLint (Expo config)             |

Type checking: `npx tsc --noEmit`.

Linting, type checking and tests run on every pull request through GitHub Actions.

Code style: functions and plain objects. The linter allows classes only to extend `Error`.

## License

MIT. See [LICENSE](LICENSE).
