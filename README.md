# JSM Metalworks — Capacitor app

Offline app copy of jsm-metalworks.com wrapped with Capacitor 8 for the
App Store (TestFlight first). Bundle ID `com.jsm.metalworks`, phone name
"Metalworks", App Store name "Flat Pattern JSM Metalworks".

- `www/` — the offline copy built from the metal-works repo with
  `python3 scripts/app_bundle.py` (source HEAD 8b5e48b4, 2026-12-30:
  2,943 files, 112.6 MB, 741 pages). Rebuild there and re-copy on updates;
  the website stays the single source.
- `plugins/jsm-tipjar` — the shared JSMTips StoreKit plugin (from
  staircase-capacitor). Tip product IDs live in the web layer
  (www/app/app-tips.js): com.jsm.metalworks.tip.coffee / .latte / .bigthanks.
  Tip jar only — no Buy Me a Coffee / Ko-fi inside iOS apps (standing rule,
  Dec 30, 2026).
- `.github/workflows/ios.yml` — iOS build + TestFlight upload (manual
  dispatch), xcode-27 runner with Xcode 27.2 selected explicitly.
- `ios-signing/metalworks-dist.p12` — the shared JSM distribution
  certificate, TO BE COMMITTED (password lives only in the
  IOS_P12_PASSWORD repo secret).

## Still needed before build 1
- The 1024x1024 app icon (none exists yet — see
  ios/App/App/Assets.xcassets/AppIcon.appiconset/ICON-MISSING.md).
- The distribution certificate at ios-signing/metalworks-dist.p12.
- An App Store provisioning profile for com.jsm.metalworks
  ("Metalworks App Store") + the IOS_MOBILEPROVISION_BASE64 secret.
- The five Actions secrets (same values as the other JSM apps).
- The App Store Connect app record for com.jsm.metalworks.
