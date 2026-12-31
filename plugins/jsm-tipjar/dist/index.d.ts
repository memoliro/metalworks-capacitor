export interface JSMTipProduct {
    id: string;
    /** Price formatted by the App Store in the user's local currency, e.g. "$2.99". */
    displayPrice: string;
}

export interface JSMTipsPlugin {
    /**
     * Look up tip products. Resolves with the products the App Store
     * returned (unknown IDs are omitted), in the order requested.
     */
    getProducts(options: { ids: string[] }): Promise<{ products: JSMTipProduct[] }>;
    /**
     * Run the purchase sheet for one product. Resolves with status
     * "success", "pending" or "cancelled"; rejects on failure.
     * The native side verifies and finishes every transaction.
     */
    purchase(options: { id: string }): Promise<{ status: 'success' | 'pending' | 'cancelled' }>;
}

export declare const JSMTips: JSMTipsPlugin;
