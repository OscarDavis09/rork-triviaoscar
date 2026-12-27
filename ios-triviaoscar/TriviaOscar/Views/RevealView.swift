import SwiftUI

struct RevealView: View {
    let session: GameSession
    let close: () -> Void
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var appeared = false
    @State private var shake: CGFloat = 0

    var body: some View {
        if let current = session.current, let outcome = session.outcome {
            VStack(spacing: 0) {
                GameHeader(session: session, close: close)
                ScrollView {
                    VStack(spacing: 10) {
                        burst(outcome)
                        ForEach(Array(current.options.enumerated()), id: \.offset) { index, option in
                            AnswerRow(index: index, text: option, state: state(index, current, outcome), compact: true)
                                .offset(x: index == outcome.chosen && !outcome.isCorrect ? shake : 0)
                        }
                        VStack(alignment: .leading, spacing: 8) {
                            Label("Did you know?", systemImage: "lightbulb.fill")
                                .font(.headline)
                                .foregroundStyle(Theme.gold)
                            Text(current.question.explanation)
                                .font(.callout)
                                .foregroundStyle(Theme.text)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .card()
                        .padding(.top, 6)
                    }
                    .padding(.horizontal, 16)
                    .padding(.bottom, 16)
                    .readableWidth()
                }
                Button {
                    Feedback.shared.tap()
                    session.advance()
                    if session.phase == .finished { Feedback.shared.play(.fanfare) }
                } label: {
                    Text(session.isLastQuestion ? "See your score" : "Next question")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(GoldButtonStyle())
                .padding(.horizontal, 16)
                .padding(.bottom, 12)
                .readableWidth()
            }
            .overlay { if outcome.isCorrect { ConfettiView() } }
            .onAppear {
                withAnimation(.spring(duration: 0.5, bounce: 0.45)) { appeared = true }
                if !outcome.isCorrect && !reduceMotion {
                    shake = 12
                    withAnimation(.spring(duration: 0.45, bounce: 0.8)) { shake = 0 }
                }
            }
        }
    }

    private func state(_ index: Int, _ current: PresentedQuestion, _ outcome: AnswerOutcome) -> AnswerRow.State {
        if index == current.correctIndex { return .correct }
        if index == outcome.chosen { return .wrong }
        return .dimmed
    }

    private func burst(_ outcome: AnswerOutcome) -> some View {
        HStack(alignment: .bottom, spacing: 0) {
            VStack(alignment: .leading, spacing: 4) {
                Text(outcome.isCorrect ? "Correct!" : (outcome.chosen == nil ? "Time's up!" : "Not quite"))
                    .font(.system(.largeTitle, weight: .bold))
                    .foregroundStyle(outcome.isCorrect ? Theme.text : Theme.wrong)
                Text("+\(outcome.points)")
                    .font(.system(size: 60, weight: .bold, design: .serif))
                    .foregroundStyle(outcome.isCorrect ? Theme.gold : Theme.secondary)
                if outcome.isCorrect {
                    Text(breakdown(outcome))
                        .font(.footnote.weight(.semibold))
                        .foregroundStyle(Theme.text)
                } else if session.mode == .survival {
                    Text(session.lives == 1 ? "1 life left" : "\(session.lives) lives left")
                        .font(.footnote.weight(.semibold))
                        .foregroundStyle(Theme.secondary)
                }
            }
            .scaleEffect(appeared || reduceMotion ? 1 : 0.6, anchor: .leading)
            .lineLimit(2)
            .minimumScaleFactor(0.6)
            .layoutPriority(1)
            Spacer(minLength: 0)
            Image(outcome.isCorrect ? "owl_applaud" : "owl_present")
                .resizable()
                .scaledToFit()
                .frame(maxWidth: 130, maxHeight: 140)
                .saturation(outcome.isCorrect ? 1 : 0.5)
                .accessibilityHidden(true)
        }
    }

    private func breakdown(_ o: AnswerOutcome) -> String {
        var parts = ["\(o.base) answer", "+\(o.speed) speed"]
        if o.streakBonus > 0 { parts.append("+\(o.streakBonus) streak") }
        return parts.joined(separator: "   ")
    }
}
