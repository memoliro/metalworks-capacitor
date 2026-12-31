# @jsm/tipjar — JSMTips StoreKit bridge

Local Capacitor plugin (iOS only) that exposes the Staircase tip jar to the
web layer. The site side wires the third "Leave a tip" Support button in app
mode; this plugin is the native half.

## Products (App Store Connect, consumable)

- `com.jsm.staircase.tip.coffee` — US$2.99
- `com.jsm.staircase.tip.latte` — US$4.99
- `com.jsm.staircase.tip.bigthanks` — US$9.99

Tips unlock nothing. Prices shown in the app come from the App Store at run
time (local currency) via `getProducts`.

## JS contract

Available in the app as `window.Capacitor.Plugins.JSMTips` (or
`import { JSMTips } from '@jsm/tipjar'`):

- `getProducts({ ids })` → `{ products: [{ id, displayPrice }] }`
  Only products the App Store returns are included, in the order requested.
- `purchase({ id })` → `{ status }` where status is `"success"`, `"pending"`
  or `"cancelled"`. Failed purchases **reject**.
- The native side verifies and finishes every transaction, including ones
  delivered later through `Transaction.updates` (e.g. Ask-to-Buy approvals).
