import SwiftUI

struct StatsView: View {
    @Environment(PlayerStore.self) private var store
    @State private var confirmReset = false

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(spacing: 16) {
                    VStack(spacing: 4) {
                        Text(store.data.totals.answered > 0
                             ? store.data.totals.accuracy.formatted(.percent.precision(.fractionLength(0)))
                             : "—")
                            .font(.system(size: 72, weight: .bold, design: .serif))
                            .foregroundStyle(Theme.goldGradient)
                        Text(store.data.totals.answered > 0
                             ? "accuracy over \(store.data.totals.answered) questions"
                             : "Play a game to see your accuracy")
                            .font(.subheadline)
                            .foregroundStyle(Theme.secondary)
                    }
                    .frame(maxWidth: .infinity)
                    .card(padding: 20)

                    LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 10) {
                        figure("Games played", "\(store.data.gamesPlayed)")
                        figure("Correct answers", "\(store.data.totals.correct)")
                        figure("Day streak", "\(store.dayStreak())")
                        figure("Best answer streak", "\(store.data.bestStreak)")
                        figure("Average time", store.data.totals.answered > 0
                               ? String(format: "%.1fs", store.averageSeconds) : "—")
                        figure("Best Survival level", "\(store.data.bestSurvivalLevel)")
                    }

                    VStack(spacing: 14) {
                        ForEach(QuizCategory.allCases) { category in
                            categoryRow(category)
                        }
                    }
                    .card()

                    VStack(spacing: 14) {
                        Toggle("Sound effects", isOn: Binding(get: { store.data.soundOn }, set: { store.setSound($0) }))
                        Toggle("Haptics", isOn: Binding(get: { store.data.hapticsOn }, set: { store.setHaptics($0) }))
                        Divider()
                        Button("Reset all progress", role: .destructive) { confirmReset = true }
                            .frame(maxWidth: .infinity, minHeight: 32)
                    }
                    .foregroundStyle(Theme.text)
                    .card()
                }
                .padding(16)
                .readableWidth()
            }
            .background(StageBackground(intensity: 0.5))
            .navigationTitle("Stats")
            .confirmationDialog("Reset scores, stats and badges?", isPresented: $confirmReset,
                                titleVisibility: .visible) {
                Button("Reset all progress", role: .destructive) { store.reset() }
            }
        }
    }

    private func figure(_ label: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(value).font(.title.bold().monospacedDigit()).foregroundStyle(Theme.text)
            Text(label).font(.caption).foregroundStyle(Theme.secondary)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .card(padding: 14)
        .accessibilityElement(children: .combine)
    }

    private func categoryRow(_ category: QuizCategory) -> some View {
        let tally = store.data.byCategory[category.rawValue] ?? Tally()
        return HStack(spacing: 12) {
            IconTile(symbol: category.symbol, color: category.color, size: 36)
            VStack(alignment: .leading, spacing: 4) {
                HStack {
                    Text(category.title).font(.subheadline.weight(.semibold)).foregroundStyle(Theme.text)
                    Spacer()
                    Text(tally.answered > 0
                         ? "\(tally.accuracy.formatted(.percent.precision(.fractionLength(0))))  ·  \(tally.correct)/\(tally.answered)"
                         : "Not played")
                        .font(.caption.monospacedDigit())
                        .foregroundStyle(Theme.secondary)
                }
                ProgressView(value: tally.accuracy).tint(category.color)
            }
        }
        .accessibilityElement(children: .combine)
    }
}
