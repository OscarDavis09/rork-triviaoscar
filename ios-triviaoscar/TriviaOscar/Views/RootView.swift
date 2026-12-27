import SwiftUI

struct RootView: View {
    @Environment(PlayerStore.self) private var store
    @State private var activeGame: ActiveGame?

    var body: some View {
        TabView {
            Tab("Play", systemImage: "play.fill") {
                HomeView { start($0) }
            }
            Tab("Stats", systemImage: "chart.bar.fill") { StatsView() }
            Tab("Awards", systemImage: "rosette") { AwardsView() }
            Tab("Ranks", systemImage: "person.3.fill") { RanksView() }
        }
        .fullScreenCover(item: $activeGame) { game in
            GameContainerView(mode: game.mode, store: store)
                .environment(store)
                .preferredColorScheme(.dark)
                .id(game.id)
        }
        .onAppear(perform: applySettings)
        .onChange(of: store.data.soundOn) { applySettings() }
        .onChange(of: store.data.hapticsOn) { applySettings() }
    }

    private func applySettings() {
        Feedback.shared.soundOn = store.data.soundOn
        Feedback.shared.hapticsOn = store.data.hapticsOn
    }

    private func start(_ mode: GameMode) {
        if mode == .daily && store.dailyRecord(on: Date()) != nil { return }
        Feedback.shared.tap()
        activeGame = ActiveGame(mode: mode)
    }
}

struct ActiveGame: Identifiable {
    let id = UUID()
    let mode: GameMode
}
