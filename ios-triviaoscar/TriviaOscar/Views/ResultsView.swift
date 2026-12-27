import SwiftUI

struct ResultsView: View {
    let result: GameResult
    let playAgain: (() -> Void)?
    let done: () -> Void
    @State private var shown = 0

    var body: some View {
        VStack(spacing: 0) {
            ScrollView {
                VStack(spacing: 16) {
                    Image("owl_applaud")
                        .resizable()
                        .scaledToFit()
                        .frame(maxHeight: 230)
                        .accessibilityHidden(true)
                    Text(headline)
                        .font(.title.bold())
                        .foregroundStyle(Theme.text)
                        .multilineTextAlignment(.center)
                    Text(shown.formatted())
                        .font(.system(size: 80, weight: .bold, design: .serif))
                        .foregroundStyle(Theme.goldGradient)
                        .contentTransition(.numericText(value: Double(shown)))
                        .minimumScaleFactor(0.5)
                        .lineLimit(1)
                        .accessibilityLabel("Score \(result.score)")
                    HStack(spacing: 10) {
                        stat("checkmark.square.fill", Theme.correct, "\(result.correct)/\(result.answered)", "correct")
                        stat("flame.fill", Color(hex: 0xF2711C), "\(result.bestStreak)", "best streak")
                        stat("stopwatch.fill", Color(hex: 0x9D6CF0),
                             String(format: "%.1fs", result.averageSeconds), "average")
                    }
                    if result.mode == .survival {
                        Text("You reached level \(result.level)")
                            .font(.headline)
                            .foregroundStyle(Theme.secondary)
                    }
                    ForEach(result.unlocked) { badge in
                        HStack(spacing: 16) {
                            BadgeMedal(achievement: badge, unlocked: true, size: 58)
                            VStack(alignment: .leading) {
                                Text("Badge unlocked").font(.subheadline).foregroundStyle(Theme.secondary)
                                Text(badge.title).font(.title3.bold()).foregroundStyle(Theme.text)
                            }
                            Spacer(minLength: 0)
                        }
                        .card()
                        .accessibilityElement(children: .combine)
                    }
                }
                .padding(16)
                .readableWidth()
            }
            VStack(spacing: 8) {
                if let playAgain {
                    Button(action: playAgain) {
                        Label("Play again", systemImage: "play.fill").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(GoldButtonStyle())
                }
                ShareLink(item: shareText) { Label("Share score", systemImage: "square.and.arrow.up") }
                    .font(.subheadline.weight(.semibold))
                    .frame(minHeight: 40)
                Button("Back to stage", action: done)
                    .font(.headline)
                    .foregroundStyle(Theme.text)
                    .frame(maxWidth: .infinity, minHeight: 44)
            }
            .padding(.horizontal, 16)
            .readableWidth()
        }
        .overlay { if result.isNewBest || !result.unlocked.isEmpty { ConfettiView() } }
        .task {
            try? await Task.sleep(for: .milliseconds(300))
            withAnimation(.easeOut(duration: 1)) { shown = result.score }
        }
    }

    private var headline: String {
        if result.isNewBest { return "New personal best" }
        if result.answered > 0 && result.correct == result.answered { return "A flawless show" }
        if result.mode == .daily { return "Tonight's score" }
        return Double(result.correct) >= Double(result.answered) * 0.6 ? "Bravo!" : "Curtain call"
    }

    private var shareText: String {
        "I scored \(result.score.formatted()) in TriviaOscar \(result.mode.title): \(result.correct)/\(result.answered) correct."
    }

    private func stat(_ symbol: String, _ color: Color, _ value: String, _ label: String) -> some View {
        VStack(spacing: 4) {
            Image(systemName: symbol).font(.title2).foregroundStyle(color)
            Text(value).font(.title3.bold()).foregroundStyle(Theme.text)
            Text(label).font(.caption).foregroundStyle(Theme.secondary)
        }
        .lineLimit(1)
        .minimumScaleFactor(0.7)
        .frame(maxWidth: .infinity)
        .card(padding: 12)
        .accessibilityElement(children: .combine)
    }
}
