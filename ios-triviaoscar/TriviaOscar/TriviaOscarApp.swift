import SwiftUI

@main
struct TriviaOscarApp: App {
    @State private var store = PlayerStore()

    var body: some Scene {
        WindowGroup {
            RootView()
                .environment(store)
                .preferredColorScheme(.dark)
                .tint(Theme.gold)
        }
    }
}
