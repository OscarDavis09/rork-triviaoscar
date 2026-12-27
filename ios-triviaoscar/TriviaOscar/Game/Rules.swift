import Foundation

/// All scoring and difficulty tuning lives here.
enum Rules {
    static let baseTime: TimeInterval = 15
    static let survivalLives = 3

    static func basePoints(difficulty: Int) -> Int { 50 + difficulty * 50 }

    /// Up to 100 extra points, proportional to the time left.
    static func speedBonus(remaining: TimeInterval, limit: TimeInterval) -> Int {
        Int((100 * max(0, min(1, remaining / limit))).rounded())
    }

    /// +25 for each consecutive correct answer after the first, capped at +150.
    static func streakBonus(streak: Int) -> Int { min(max(streak - 1, 0), 6) * 25 }

    static func survivalLevel(answered: Int) -> Int { answered / 4 + 1 }

    static func timeLimit(mode: GameMode, answered: Int) -> TimeInterval {
        guard mode == .survival else { return baseTime }
        let level = survivalLevel(answered: answered)
        return max(8, baseTime - TimeInterval(max(0, level - 3)))
    }

    static func difficulty(mode: GameMode, index: Int) -> Int {
        switch mode {
        case .classic, .daily: index < 4 ? 1 : (index < 7 ? 2 : 3)
        case .endless: index < 5 ? 1 : (index < 12 ? 2 : 3)
        case .survival:
            switch survivalLevel(answered: index) {
            case 1: 1
            case 2, 3: 2
            default: 3
            }
        }
    }
}
