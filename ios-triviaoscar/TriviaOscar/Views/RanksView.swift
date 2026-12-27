import SwiftUI

struct RanksView: View {
    @Environment(PlayerStore.self) private var store
    @State private var mode: GameMode = .classic
    @State private var entries: [ScoreEntry] = []

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 12) {
                    Picker("Mode", selection: $mode) {
                        ForEach(GameMode.allCases) { mode in
                            Text(mode == .daily ? "Daily" : mode.title).tag(mode)
                        }
                    }
                    .pickerStyle(.segmented)

                    if entries.isEmpty {
                        ContentUnavailableView("No scores yet", systemImage: "trophy",
                                               description: Text("Finish a \(mode.title) game to take first place."))
                            .padding(.top, 40)
                    } else {
                        ForEach(Array(entries.enumerated()), id: \.element.id) { rank, entry in
                            row(rank + 1, entry)
                        }
                    }
                    Text("Your best scores on this iPhone. Online rankings are not available yet.")
                        .font(.footnote)
                        .foregroundStyle(Theme.secondary)
                        .multilineTextAlignment(.center)
                        .padding(.top, 8)
                }
                .padding(16)
                .readableWidth()
            }
            .background(StageBackground(intensity: 0.5))
            .navigationTitle("Ranks")
            .task(id: "\(mode.rawValue)-\(store.data.gamesPlayed)-\(store.data.scores.count)") {
                entries = (try? await LocalLeaderboard(store: store).top(mode: mode, limit: 10)) ?? []
            }
        }
    }

    private func row(_ rank: Int, _ entry: ScoreEntry) -> some View {
        HStack(spacing: 14) {
            Text("\(rank)")
                .font(.system(.title2, design: .serif, weight: .bold))
                .foregroundStyle(rank == 1 ? Theme.gold : Theme.secondary)
                .frame(width: 32)
            VStack(alignment: .leading) {
                Text(entry.date.formatted(date: .abbreviated, time: .shortened))
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(Theme.text)
                Text("\(entry.correct)/\(entry.answered) correct")
                    .font(.caption)
                    .foregroundStyle(Theme.secondary)
            }
            Spacer()
            Text(entry.score.formatted())
                .font(.title3.bold().monospacedDigit())
                .foregroundStyle(Theme.gold)
        }
        .card(padding: 14)
        .accessibilityElement(children: .combine)
    }
}
