import Foundation
import Capacitor
import StoreKit

/// JSMTips — StoreKit bridge for the Staircase tip jar.
///
/// Contract (agreed with the site side):
/// - getProducts({ ids }) -> { products: [{ id, displayPrice }] }
///   Only products the App Store returns are included, in the order requested.
/// - purchase({ id }) -> { status } where status is "success", "pending" or
///   "cancelled". A failed purchase (StoreKit error, unknown product, or a
///   transaction that fails verification) REJECTS the call.
/// - The native side verifies and finishes every transaction: the purchase
///   transaction after a verified success, and any transaction delivered
///   later through Transaction.updates (e.g. an Ask-to-Buy approval).
@objc(JSMTipsPlugin)
public class JSMTipsPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "JSMTipsPlugin"
    public let jsName = "JSMTips"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getProducts", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "purchase", returnType: CAPPluginReturnPromise)
    ]

    private var updatesTask: Task<Void, Never>?

    override public func load() {
        updatesTask = Task {
            for await update in Transaction.updates {
                if case .verified(let transaction) = update {
                    await transaction.finish()
                }
            }
        }
    }

    @objc func getProducts(_ call: CAPPluginCall) {
        let ids = (call.getArray("ids") ?? []).compactMap { $0 as? String }
        guard !ids.isEmpty else {
            call.reject("getProducts needs a non-empty ids array")
            return
        }
        Task {
            do {
                let products = try await Product.products(for: ids)
                let byId = Dictionary(uniqueKeysWithValues: products.map { ($0.id, $0) })
                var out: [[String: Any]] = []
                for id in ids {
                    if let p = byId[id] {
                        out.append(["id": p.id, "displayPrice": p.displayPrice])
                    }
                }
                call.resolve(["products": out])
            } catch {
                call.reject("StoreKit product lookup failed: \(error.localizedDescription)")
            }
        }
    }

    @objc func purchase(_ call: CAPPluginCall) {
        guard let id = call.getString("id"), !id.isEmpty else {
            call.reject("purchase needs an id")
            return
        }
        Task {
            do {
                guard let product = try await Product.products(for: [id]).first else {
                    call.reject("Product not found: \(id)")
                    return
                }
                let result = try await product.purchase()
                switch result {
                case .success(let verification):
                    switch verification {
                    case .verified(let transaction):
                        await transaction.finish()
                        call.resolve(["status": "success"])
                    case .unverified(_, let error):
                        call.reject("Transaction could not be verified: \(error.localizedDescription)")
                    }
                case .userCancelled:
                    call.resolve(["status": "cancelled"])
                case .pending:
                    call.resolve(["status": "pending"])
                @unknown default:
                    call.reject("Unknown purchase result")
                }
            } catch {
                call.reject("Purchase failed: \(error.localizedDescription)")
            }
        }
    }
}
