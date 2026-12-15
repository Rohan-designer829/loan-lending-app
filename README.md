# BeeRupii · React prototype

Interactive implementation of the 62 phone frames in Figma section 156:12568. The design's sample identity, OTP, PAN, loan details and balances are fixed demo content. This app does not authenticate users, collect applications, transfer money or contact lenders.

## Run

With Node 24, run `npm ci`, then `npm run dev`. Run `npm test` to check navigation targets. To build for Android, run `npm run android`, open the android folder in Android Studio with JDK 21 and SDK 35, sync Gradle and press Run. After web changes rerun `npm run android`. GitHub Actions also produces a debug APK under the successful run's artifacts.

## Explore

Wait for the splash, advance through onboarding, then tap Get OTP and Continue. Tap the loan offer, follow the sample application and choose the matched lender. Drag on the matching screen for the longer wait. Tapping sample inputs can open validation states. Use browser back to retrace steps.

Use Screens on desktop, press M, or long-press the screen on mobile to pick any frame, including alternate repayment and error states. Direct links use the numeric hash in screens.json, e.g. #76 for the full home screen and #41 for support.

## Implementation

React controls navigation, history, timers, gestures and the screen picker. Local SVGs retain Figma glyph outlines, shapes, image fills and interaction regions. The original .fig is excluded. The prototype simulates fields and keypads. It uses browser View Transitions for matching layers and fades, with instant navigation on older engines or reduced motion. Figma glass effects, layer interpolation and the drifting loan offer are approximations. Several quick actions and the missing CTA destination use inferred links. No production banking services are configured.
