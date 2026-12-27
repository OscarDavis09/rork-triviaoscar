import Foundation
import Observation

struct Tally: Codable {
    var answered = 0
    var correct = 0
    var accuracy: Double { answered > 0 ? Double(correct) / Double(answered) : 0 }
}

struct DailyRecord: Codable {
    var score = 0
    var marks: [Bool] = []
}

/// Everything saved on the device.
struct PlayerData: Codable {
    var gamesPlayed = 0
    var totals = Tally()
    var totalSeconds: Double = 0
    var bestStreak = 0
    var bestEndlessRun = 0
    var bestSurvivalLevel = 0
    var byCategory: [String: Tally] = [:]
    var scores: [ScoreEntry] = []
    var daily: [String: DailyRecord] = [:]
    var playDays: Set<String> = []
    var unlocked: [String: Date] = [:]
    var progress: [String: Int] = [:]
    var recentIDs: [String] = []
    var selected: Set<QuizCategory> = Set(QuizCategory.allCases)
    var soundOn = true
    var hapticsOn = true
}

@Observable
final class PlayerStore {
    private static let key = "player.v1"
    private let defaults: UserDefaults
    private(set) var data: PlayerData {
        didSet { save() }
    }

    init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
        if let raw = defaults.data(forKey: Self.key),
           let decoded = try? JSONDecoder().decode(PlayerData.self, from: raw) {
            data = decoded
        } else {
            data = PlayerData()
        }
    }

    private func save() {
        guard let raw = try? JSONEncoder().encode(data) else { return }
        defaults.set(raw, forKey: Self.key)
    }

    // MARK: Settings

    var selectedCategories: Set<QuizCategory> { data.selected }
    var isMixingAll: Bool { data.selected.count == QuizCategory.allCases.count }
    var recentIDs: [String] { data.recentIDs }

    /// From "all", a tap picks just that category; later taps add or remove. Empty returns to all.
    func toggle(_ category: QuizCategory) {
        var next = data.selected
        if isMixingAll {
            next = [category]
        } else if next.contains(category) {
            next.remove(category)
        } else {
            next.insert(category)
        }
        data.selected = next.isEmpty ? Set(QuizCategory.allCases) : next
    }

    func mixAll() { data.selected = Set(QuizCategory.allCases) }
    func setSound(_ on: Bool) { data.soundOn = on }
    func setHaptics(_ on: Bool) { data.hapticsOn = on }

    func reset() {
        var fresh = PlayerData()
        fresh.selected = data.selected
        fresh.soundOn = data.soundOn
        fresh.hapticsOn = data.hapticsOn
        // Keep today's daily attempt so a reset cannot replay it.
        let today = DayKey.string(for: Date())
        fresh.daily[today] = data.daily[today]
        data = fresh
    }

    // MARK: Reading

    func scores(_ mode: GameMode) -> [ScoreEntry] {
        data.scores.filter { $0.mode == mode }.sorted { $0.score > $1.score }
    }

    func best(_ mode: GameMode) -> Int { scores(mode).first?.score ?? 0 }

    func dailyRecord(on date: Date) -> DailyRecord? { data.daily[DayKey.string(for: date)] }

    var averageSeconds: Double {
        data.totals.answered > 0 ? data.totalSeconds / Double(data.totals.answered) : 0
    }

    /// Consecutive days played, still alive if the last one was yesterday.
    func dayStreak(on date: Date = Date()) -> Int {
        let calendar = Calendar.current
        var day = date
        if !data.playDays.contains(DayKey.string(for: day)) {
            day = calendar.date(byAdding: .day, value: -1, to: day) ?? day
        }
        var count = 0
        while data.playDays.contains(DayKey.string(for: day)) {
            count += 1
            guard let previous = calendar.date(byAdding: .day, value: -1, to: day) else { break }
            day = previous
        }
        return count
    }

    func progress(_ achievement: Achievement) -> Int {
        data.unlocked[achievement.rawValue] != nil
            ? achievement.goal
            : min(data.progress[achievement.rawValue] ?? 0, achievement.goal)
    }

    func unlockDate(_ achievement: Achievement) -> Date? { data.unlocked[achievement.rawValue] }

    // MARK: Recording

    func startDaily(on date: Date) {
        let key = DayKey.string(for: date)
        if data.daily[key] == nil { data.daily[key] = DailyRecord() }
    }

    func updateDaily(on date: Date, score: Int, marks: [Bool]) {
        data.daily[DayKey.string(for: date)] = DailyRecord(score: score, marks: marks)
    }

    func record(question: Question, correct: Bool, seconds: Double, streak: Int, fastCorrect: Int) -> [Achievement] {
        var next = data
        next.totals.answered += 1
        next.totals.correct += correct ? 1 : 0
        next.totalSeconds += seconds
        var tally = next.byCategory[question.category.rawValue] ?? Tally()
        tally.answered += 1
        tally.correct += correct ? 1 : 0
        next.byCategory[question.category.rawValue] = tally
        next.bestStreak = max(next.bestStreak, streak)
        next.playDays.insert(DayKey.string(for: Date()))
        next.recentIDs.append(question.id)
        if next.recentIDs.count > 150 { next.recentIDs.removeFirst(next.recentIDs.count - 150) }
        data = next

        let days = dayStreak()
        return unlock([
            .quickThinker: fastCorrect,
            .hotStreak: streak,
            .unstoppable: streak,
            .threeNights: days,
            .fullWeek: days,
            .century: data.totals.correct,
            .scholar: data.totals.correct,
            .allRounder: data.byCategory.values.filter { $0.correct > 0 }.count,
        ])
    }

    func finish(mode: GameMode, score: Int, correct: Int, answered: Int, level: Int) -> [Achievement] {
        var next = data
        next.gamesPlayed += 1
        next.scores.append(ScoreEntry(mode: mode, score: score, correct: correct, answered: answered, date: Date()))
        // Keep the best 20 per mode.
        next.scores = GameMode.allCases.flatMap { m in
            next.scores.filter { $0.mode == m }.sorted { $0.score > $1.score }.prefix(20)
        }
        if mode == .endless { next.bestEndlessRun = max(next.bestEndlessRun, correct) }
        if mode == .survival { next.bestSurvivalLevel = max(next.bestSurvivalLevel, level) }
        data = next

        var values: [Achievement: Int] = [.debut: 1, .bigScore: score]
        if mode == .classic || mode == .daily { values[.perfectTen] = correct }
        if mode == .endless { values[.marathon] = correct }
        if mode == .survival { values[.survivor] = level }
        if mode == .daily && answered == 10 { values[.dailyDebut] = 1 }
        return unlock(values)
    }

    private func unlock(_ values: [Achievement: Int]) -> [Achievement] {
        var next = data
        var new: [Achievement] = []
        for achievement in Achievement.allCases {
            guard let value = values[achievement], next.unlocked[achievement.rawValue] == nil else { continue }
            next.progress[achievement.rawValue] = max(next.progress[achievement.rawValue] ?? 0, value)
            if value >= achievement.goal {
                next.unlocked[achievement.rawValue] = Date()
                new.append(achievement)
            }
        }
        data = next
        return new
    }
}
