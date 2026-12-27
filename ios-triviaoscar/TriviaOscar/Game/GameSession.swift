import Foundation
import Observation

struct AnswerOutcome {
    let chosen: Int?          // nil when the clock ran out
    let isCorrect: Bool
    let base: Int
    let speed: Int
    let streakBonus: Int
    let seconds: TimeInterval
    var points: Int { base + speed + streakBonus }
}

struct GameResult {
    let mode: GameMode
    let score: Int
    let correct: Int
    let answered: Int
    let bestStreak: Int
    let averageSeconds: TimeInterval
    let level: Int
    let isNewBest: Bool
    let unlocked: [Achievement]
}

/// Runs one game from the first question to the final score.
@Observable
final class GameSession {
    nonisolated enum Phase: Equatable { case question, reveal, finished }

    let mode: GameMode
    private(set) var phase: Phase = .question
    private(set) var current: PresentedQuestion?
    private(set) var outcome: AnswerOutcome?
    private(set) var index = 0
    private(set) var score = 0
    private(set) var streak = 0
    private(set) var lives = Rules.survivalLives
    private(set) var timeLimit = Rules.baseTime
    private(set) var deadline = Date()
    private(set) var result: GameResult?
    private(set) var marks: [Bool] = []

    private let store: PlayerStore
    private let bank: QuestionBank
    private let categories: Set<QuizCategory>
    private var dailySet: [PresentedQuestion] = []
    private var used: Set<String> = []
    private var bestStreak = 0
    private var totalSeconds: TimeInterval = 0
    private var fastCorrect = 0
    private let startDate = Date()
    private let previousBest: Int
    private var unlocked: [Achievement] = []

    init(mode: GameMode, store: PlayerStore, bank: QuestionBank = .shared) {
        self.mode = mode
        self.store = store
        self.bank = bank
        categories = mode == .daily ? Set(QuizCategory.allCases) : store.selectedCategories
        previousBest = store.best(mode)
        if mode == .daily {
            dailySet = bank.daily(for: startDate)
            store.startDaily(on: startDate)
        }
        load()
    }

    var isLastQuestion: Bool {
        if let limit = mode.questionLimit { return index + 1 >= limit }
        if mode == .endless { return outcome?.isCorrect == false }
        return lives <= 0
    }

    var correctCount: Int { marks.filter { $0 }.count }
    var level: Int { Rules.survivalLevel(answered: index) }

    func remaining(at date: Date = Date()) -> TimeInterval {
        max(0, deadline.timeIntervalSince(date))
    }

    /// Records an answer, or a timeout when `choice` is nil.
    func answer(_ choice: Int?) {
        guard phase == .question, let current else { return }
        let left = remaining()
        // A tap that lands after the clock ran out counts as a timeout.
        let chosen = left > 0 ? choice : nil
        let correct = chosen == current.correctIndex
        let seconds = timeLimit - left
        streak = correct ? streak + 1 : 0
        bestStreak = max(bestStreak, streak)
        let outcome = AnswerOutcome(
            chosen: chosen,
            isCorrect: correct,
            base: correct ? Rules.basePoints(difficulty: current.question.difficulty) : 0,
            speed: correct ? Rules.speedBonus(remaining: left, limit: timeLimit) : 0,
            streakBonus: correct ? Rules.streakBonus(streak: streak) : 0,
            seconds: seconds
        )
        self.outcome = outcome
        score += outcome.points
        totalSeconds += seconds
        marks.append(correct)
        if correct && seconds <= 3 { fastCorrect += 1 }
        if !correct && mode == .survival { lives -= 1 }
        unlocked += store.record(question: current.question, correct: correct, seconds: seconds,
                                 streak: streak, fastCorrect: fastCorrect)
        if mode == .daily {
            store.updateDaily(on: startDate, score: score, marks: marks)
        }
        phase = .reveal
    }

    func advance() {
        guard phase == .reveal else { return }
        if isLastQuestion {
            finish()
        } else {
            index += 1
            load()
        }
    }

    /// Ends early from the close button, keeping what has been scored.
    @discardableResult
    func quit() -> GameResult? {
        if result == nil && !marks.isEmpty { finish() }
        return result
    }

    private func load() {
        if mode == .daily {
            current = index < dailySet.count ? dailySet[index] : nil
        } else if let question = bank.next(difficulty: Rules.difficulty(mode: mode, index: index),
                                           categories: categories, used: used, recent: store.recentIDs) {
            var generator = SystemRandomNumberGenerator()
            current = QuestionBank.present(question, using: &generator)
        } else {
            current = nil
        }
        if let current { used.insert(current.id) }
        outcome = nil
        timeLimit = Rules.timeLimit(mode: mode, answered: index)
        deadline = Date().addingTimeInterval(timeLimit)
        phase = .question
    }

    private func finish() {
        guard result == nil else { return }
        let answered = marks.count
        let finalLevel = Rules.survivalLevel(answered: max(0, answered - 1))
        unlocked += store.finish(mode: mode, score: score, correct: correctCount, answered: answered,
                                 level: finalLevel)
        result = GameResult(
            mode: mode, score: score, correct: correctCount, answered: answered,
            bestStreak: bestStreak,
            averageSeconds: answered > 0 ? totalSeconds / Double(answered) : 0,
            level: finalLevel,
            isNewBest: score > previousBest && score > 0,
            unlocked: unlocked
        )
        phase = .finished
    }
}
