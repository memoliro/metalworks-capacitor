import UIKit
import Capacitor

/// Standing rule (memoli, Dec 31, 2026): every iOS app enables the iPhone's
/// built-in edge-swipe back/forward gesture in the native layer.
class MainViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.webView?.allowsBackForwardNavigationGestures = true
    }
}
