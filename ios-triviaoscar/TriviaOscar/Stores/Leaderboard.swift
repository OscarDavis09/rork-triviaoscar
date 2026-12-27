import Foundation

struct ScoreEntry: Codable, Identifiable {
    var id = UUID()
    var mode: GameMode
    var score: Int
    var correct: Int
    var answered: Int
    var date: Date
    /// Reserved for online play.
    var playerName: String = "You"
}

/// The seam for online leaderboards: add a remote implementation and pass it to PlayerStore's views.
protocol LeaderboardService {
    func top(mode: GameMode, limit: Int) async throws -> [ScoreEntry]
    func submit(_ entry: ScoreEntry) async throws
}

/// Ranks this iPhone's own scores.
struct LocalLeaderboard: LeaderboardService {
    let store: PlayerStore

    func top(mode: GameMode, limit: Int) async throws -> [ScoreEntry] {
        Array(store.scores(mode).prefix(limit))
    }

    // PlayerStore already saves every finished game locally.
    func submit(_ entry: ScoreEntry) async throws {}
}
