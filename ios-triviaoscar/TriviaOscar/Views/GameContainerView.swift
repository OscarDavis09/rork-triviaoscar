import SwiftUI

/// Hosts one game and swaps between question, reveal and score screens.
struct GameContainerView: View {
    let mode: GameMode
    let store: PlayerStore
    @Environment(\.dismiss) private var dismiss
    @State private var session: GameSession?
    @State private var confirmQuit = false

    var body: some View {
        ZStack {
            StageBackground()
            if let session {
                screen(session)
            }
        }
        .animation(.spring(duration: 0.4), value: session?.phase)
        .animation(.spring(duration: 0.4), value: session?.index)
        .onAppear { if session == nil { session = GameSession(mode: mode, store: store) } }
        .alert("Leave the game?", isPresented: $confirmQuit) {
            Button("Keep playing", role: .cancel) {}
            Button("Leave", role: .destructive) { leave() }
        } message: {
            Text(mode == .daily
                 ? "This uses up today's attempt. Your score so far is kept."
                 : "Your score so far is kept. The clock is still running.")
        }
    }

    @ViewBuilder
    private func screen(_ session: GameSession) -> some View {
        switch session.phase {
        case .question:
            QuestionView(session: session, close: askToQuit)
                .id(session.index)
                .transition(.asymmetric(insertion: .move(edge: .trailing).combined(with: .opacity),
                                        removal: .opacity))
        case .reveal:
            RevealView(session: session, close: askToQuit)
                .transition(.opacity)
        case .finished:
            if let result = session.result {
                ResultsView(result: result, playAgain: replay, done: close)
                    .transition(.opacity.combined(with: .scale(scale: 0.96)))
            }
        }
    }

    /// The daily challenge has one attempt, so it offers no replay.
    private var replay: (() -> Void)? {
        if mode == .daily { return nil }
        return { restart() }
    }

    private func askToQuit() { confirmQuit = true }
    private func close() { dismiss() }

    private func leave() {
        if session?.quit() == nil { dismiss() }
    }

    private func restart() {
        Feedback.shared.tap()
        session = GameSession(mode: mode, store: store)
    }
}
