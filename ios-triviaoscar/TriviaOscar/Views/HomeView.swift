import SwiftUI

struct HomeView: View {
    @Environment(PlayerStore.self) private var store
    @Environment(\.scenePhase) private var scenePhase
    let play: (GameMode) -> Void
    /// Refreshed when the app returns, so a new day shows a new challenge.
    @State private var today = Date()

    var body: some View {
        ScrollView {
            VStack(spacing: 20) {
                header
                dailyCard
                modes
                categories
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 24)
            .readableWidth()
        }
        .background(StageBackground(intensity: 0.8))
        .onChange(of: scenePhase) { if scenePhase == .active { today = Date() } }
        .onAppear { today = Date() }
    }

    private var header: some View {
        HStack {
            VStack(alignment: .leading, spacing: 0) {
                Text("TriviaOscar")
                    .font(.system(.title, design: .rounded, weight: .heavy))
                    .foregroundStyle(Theme.text)
                Capsule().fill(Theme.goldGradient).frame(width: 120, height: 3)
            }
            Spacer()
            let streak = store.dayStreak(on: today)
            Label(streak == 0 ? "Start a streak" : "\(streak) day streak", systemImage: "flame.fill")
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(Theme.gold)
                .padding(.horizontal, 12).padding(.vertical, 8)
                .background(Theme.goldDeep.opacity(0.22), in: .capsule)
        }
        .padding(.top, 8)
    }

    private var dailyCard: some View {
        let record = store.dailyRecord(on: today)
        return HStack(spacing: 0) {
            VStack(alignment: .leading, spacing: 8) {
                Text("Daily\nChallenge")
                    .font(.system(.largeTitle, weight: .bold))
                    .foregroundStyle(Theme.text)
                Text(today.formatted(.dateTime.weekday(.wide).day().month(.wide)))
                    .font(.subheadline.weight(.medium))
                    .foregroundStyle(Theme.secondary)
                Spacer(minLength: 16)
                if let record {
                    Label("\(record.score.formatted()) points", systemImage: "checkmark.circle.fill")
                        .font(.headline)
                        .foregroundStyle(Theme.correct)
                    Text("\(record.marks.filter { $0 }.count)/10 correct. Back tomorrow.")
                        .font(.caption)
                        .foregroundStyle(Theme.secondary)
                } else {
                    Button("Play tonight's 10") { play(.daily) }
                        .buttonStyle(GoldButtonStyle())
                }
            }
            .padding(20)
            .layoutPriority(1)
            Spacer(minLength: 0)
        }
        .frame(maxWidth: .infinity, minHeight: 250, alignment: .leading)
        .background(alignment: .bottomTrailing) {
            Image("owl_present")
                .resizable()
                .scaledToFit()
                .frame(width: 210, height: 230)
                .offset(x: 16)
                .accessibilityHidden(true)
        }
        .background(
            RadialGradient(colors: [Color(hex: 0x5A3A14), Color(hex: 0x1C1217)],
                           center: .topTrailing, startRadius: 0, endRadius: 320)
        )
        .clipShape(.rect(cornerRadius: 24, style: .continuous))
        .overlay {
            RoundedRectangle(cornerRadius: 24, style: .continuous).stroke(Theme.gold.opacity(0.35))
        }
    }

    private var modes: some View {
        HStack(spacing: 10) {
            modeTile(.classic, detail: store.best(.classic) > 0 ? "Best \(store.best(.classic).formatted())" : "10 questions")
            modeTile(.endless, detail: store.data.bestEndlessRun > 0 ? "Best \(store.data.bestEndlessRun)" : "Sudden death")
            modeTile(.survival, detail: store.data.bestSurvivalLevel > 0 ? "Level \(store.data.bestSurvivalLevel)" : "3 lives")
        }
    }

    private func modeTile(_ mode: GameMode, detail: String) -> some View {
        Button { play(mode) } label: {
            VStack(spacing: 8) {
                IconTile(symbol: mode.symbol, color: mode.color, size: 48)
                Text(mode.title).font(.headline).foregroundStyle(Theme.text)
                Text(detail).font(.caption).foregroundStyle(Theme.secondary)
            }
            .lineLimit(1)
            .minimumScaleFactor(0.7)
            .frame(maxWidth: .infinity)
            .card(padding: 12)
        }
        .buttonStyle(PressableStyle())
        .accessibilityHint(mode.rules)
    }

    private var categories: some View {
        VStack(spacing: 14) {
            HStack {
                Text("Your categories").font(.title2.bold()).foregroundStyle(Theme.text)
                Spacer()
                Button {
                    store.mixAll()
                    Feedback.shared.tap()
                } label: {
                    Label(store.isMixingAll ? "Mixing all 11" : "Mix all 11", systemImage: "shuffle")
                        .font(.subheadline.weight(.semibold))
                        .padding(.horizontal, 12).padding(.vertical, 9)
                        .background(Theme.goldDeep.opacity(0.22), in: .capsule)
                }
            }
            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), alignment: .top), count: 4), spacing: 16) {
                ForEach(QuizCategory.allCases) { category in
                    categoryButton(category)
                }
            }
            Text("Tap to choose. Daily Challenge always mixes everything.")
                .font(.footnote)
                .foregroundStyle(Theme.secondary)
        }
    }

    private func categoryButton(_ category: QuizCategory) -> some View {
        let on = store.selectedCategories.contains(category)
        let picked = on && !store.isMixingAll
        return Button {
            withAnimation(.snappy) { store.toggle(category) }
            Feedback.shared.tap()
        } label: {
            VStack(spacing: 6) {
                IconTile(symbol: category.symbol, color: category.color)
                    .overlay {
                        if picked {
                            RoundedRectangle(cornerRadius: 22, style: .continuous)
                                .stroke(Theme.gold, lineWidth: 3)
                                .padding(-4)
                        }
                    }
                Text(category.shortTitle)
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(Theme.text)
                    .lineLimit(1)
                    .minimumScaleFactor(0.7)
            }
            .opacity(on ? 1 : 0.35)
        }
        .buttonStyle(PressableStyle())
        .accessibilityLabel(category.title)
        .accessibilityAddTraits(on ? .isSelected : [])
    }
}
