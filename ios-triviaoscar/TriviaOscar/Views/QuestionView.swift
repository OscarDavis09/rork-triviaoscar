import SwiftUI

struct QuestionView: View {
    let session: GameSession
    let close: () -> Void

    var body: some View {
        VStack(spacing: 0) {
            GameHeader(session: session, close: close)
            if let current = session.current {
                GeometryReader { geo in
                    ScrollView {
                        VStack(spacing: 14) {
                            CountdownRing(session: session, size: min(190, max(110, geo.size.height * 0.27)))
                            chips(current.question.category)
                            Text(current.question.text)
                                .font(.system(.title2, weight: .bold))
                                .foregroundStyle(Theme.text)
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .fixedSize(horizontal: false, vertical: true)
                            Spacer(minLength: 0)
                            ForEach(Array(current.options.enumerated()), id: \.offset) { index, option in
                                Button {
                                    session.answer(index)
                                    Feedback.shared.answer(correct: session.outcome?.isCorrect == true)
                                } label: {
                                    AnswerRow(index: index, text: option, state: .open)
                                }
                                .buttonStyle(PressableStyle())
                            }
                        }
                        .padding(.horizontal, 16)
                        .padding(.vertical, 8)
                        .frame(minHeight: geo.size.height)
                        .readableWidth()
                    }
                    .scrollBounceBehavior(.basedOnSize)
                }
            } else {
                ContentUnavailableView("No questions found", systemImage: "questionmark.circle")
            }
        }
    }

    private func chips(_ category: QuizCategory) -> some View {
        HStack(spacing: 10) {
            Label(category.title, systemImage: category.symbol)
                .padding(.horizontal, 14).padding(.vertical, 8)
                .background(category.color, in: .capsule)
                .foregroundStyle(.white)
            if session.streak > 1 {
                Label("\(session.streak) streak", systemImage: "flame.fill")
                    .padding(.horizontal, 14).padding(.vertical, 8)
                    .background(Theme.goldDeep.opacity(0.3), in: .capsule)
                    .foregroundStyle(Theme.gold)
            }
        }
        .font(.subheadline.weight(.semibold))
        .lineLimit(1)
        .minimumScaleFactor(0.7)
    }
}

struct GameHeader: View {
    let session: GameSession
    let close: () -> Void

    var body: some View {
        HStack(spacing: 12) {
            Button(action: close) {
                Image(systemName: "xmark")
                    .font(.body.weight(.bold))
                    .foregroundStyle(Theme.text)
                    .frame(width: 44, height: 44)
                    .background(Theme.surface, in: .circle)
            }
            .accessibilityLabel("Leave game")

            if let limit = session.mode.questionLimit {
                Text("\(session.index + 1) of \(limit)").font(.subheadline.weight(.semibold))
                HStack(spacing: 3) {
                    ForEach(0..<limit, id: \.self) { i in
                        Capsule()
                            .fill(i < session.marks.count
                                  ? (session.marks[i] ? Theme.gold : Theme.wrong)
                                  : .white.opacity(0.18))
                            .frame(height: 6)
                    }
                }
                .accessibilityHidden(true)
            } else if session.mode == .survival {
                Text("Level \(session.level)").font(.subheadline.weight(.semibold))
                HStack(spacing: 4) {
                    ForEach(0..<Rules.survivalLives, id: \.self) { i in
                        Image(systemName: i < session.lives ? "heart.fill" : "heart")
                            .foregroundStyle(Theme.wrong)
                    }
                }
                .accessibilityElement(children: .ignore)
                .accessibilityLabel("\(session.lives) lives left")
                Spacer()
            } else {
                Text("Question \(session.index + 1)").font(.subheadline.weight(.semibold))
                Spacer()
            }
            Text(session.score.formatted())
                .font(.headline.monospacedDigit())
                .foregroundStyle(Theme.gold)
                .contentTransition(.numericText(value: Double(session.score)))
                .accessibilityLabel("Score \(session.score)")
        }
        .foregroundStyle(Theme.text)
        .padding(.horizontal, 16)
        .padding(.vertical, 6)
        .readableWidth()
    }
}

/// The marquee-bulb countdown. Also drives the ticking and the timeout.
struct CountdownRing: View {
    let session: GameSession
    let size: CGFloat
    private let bulbs = 20

    var body: some View {
        TimelineView(.periodic(from: .now, by: 0.1)) { timeline in
            let remaining = session.remaining(at: timeline.date)
            let lit = Int((remaining / session.timeLimit * Double(bulbs)).rounded(.up))
            let urgent = remaining <= 5
            let color = urgent ? Theme.wrong : Theme.gold
            ZStack {
                ForEach(0..<bulbs, id: \.self) { i in
                    // Bulbs go dark anticlockwise from the top.
                    let on = i < lit
                    Circle()
                        .fill(on ? color : Color(hex: 0x3A3138))
                        .frame(width: size * 0.09, height: size * 0.09)
                        .shadow(color: on ? color.opacity(0.9) : .clear, radius: 6)
                        .offset(y: -size * 0.45)
                        .rotationEffect(.degrees(Double(i) / Double(bulbs) * 360))
                }
                Text("\(Int(remaining.rounded(.up)))")
                    .font(.system(size: size * 0.4, weight: .bold).monospacedDigit())
                    .foregroundStyle(urgent ? Theme.wrong : Theme.text)
            }
        }
        .frame(width: size, height: size)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(Int(session.timeLimit)) second countdown")
        .task { await run() }
    }

    private func run() async {
        for second in stride(from: 5, through: 1, by: -1) {
            let wait = session.remaining() - Double(second)
            if wait < 0 { continue }
            do { try await Task.sleep(for: .seconds(wait)) } catch { return }
            guard session.phase == .question else { return }
            Feedback.shared.tick()
        }
        do { try await Task.sleep(for: .seconds(session.remaining())) } catch { return }
        guard session.phase == .question else { return }
        session.answer(nil)
        Feedback.shared.answer(correct: false)
    }
}

struct AnswerRow: View {
    enum State { case open, correct, wrong, dimmed }

    let index: Int
    let text: String
    let state: State
    var compact = false

    private var accent: Color {
        switch state {
        case .correct: Theme.correct
        case .wrong: Theme.wrong
        default: Theme.gold
        }
    }

    var body: some View {
        HStack(spacing: 14) {
            Text(["A", "B", "C", "D"][index % 4])
                .font(.headline)
                .foregroundStyle(state == .dimmed ? Theme.text : Theme.canvas)
                .frame(width: 34, height: 34)
                .background(state == .dimmed ? Color.white.opacity(0.12) : accent,
                            in: .rect(cornerRadius: 10, style: .continuous))
            Text(text)
                .font(.body.weight(.semibold))
                .foregroundStyle(Theme.text)
                .multilineTextAlignment(.leading)
                .fixedSize(horizontal: false, vertical: true)
            Spacer(minLength: 0)
            if state == .correct || state == .wrong {
                Image(systemName: state == .correct ? "checkmark.circle.fill" : "xmark.circle.fill")
                    .font(.title2)
                    .foregroundStyle(accent)
            }
        }
        .padding(.horizontal, 16)
        .padding(.vertical, compact ? 8 : 13)
        .frame(maxWidth: .infinity)
        .background {
            RoundedRectangle(cornerRadius: Theme.radius, style: .continuous)
                .fill(Theme.surface)
                .overlay {
                    RoundedRectangle(cornerRadius: Theme.radius, style: .continuous)
                        .fill(state == .correct || state == .wrong ? accent.opacity(0.16) : .clear)
                }
        }
        .overlay {
            RoundedRectangle(cornerRadius: Theme.radius, style: .continuous)
                .stroke(state == .correct || state == .wrong ? accent : .white.opacity(0.08),
                        lineWidth: state == .correct || state == .wrong ? 1.5 : 1)
        }
        .opacity(state == .dimmed ? 0.65 : 1)
        .accessibilityElement(children: .combine)
        .accessibilityValue(state == .correct ? "Correct answer" : state == .wrong ? "Your answer, wrong" : "")
    }
}
