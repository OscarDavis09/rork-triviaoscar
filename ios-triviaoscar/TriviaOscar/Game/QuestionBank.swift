import Foundation

struct QuestionBank {
    static let shared = QuestionBank()

    let questions: [Question]

    init(bundle: Bundle = .main) {
        guard let url = bundle.url(forResource: "questions", withExtension: "json"),
              let data = try? Data(contentsOf: url),
              let decoded = try? JSONDecoder().decode([Question].self, from: data) else {
            assertionFailure("questions.json is missing or invalid")
            questions = []
            return
        }
        questions = decoded.sorted { $0.id < $1.id }
    }

    /// Picks the next question, preferring the wanted difficulty and ones not seen recently.
    func next(difficulty: Int, categories: Set<QuizCategory>, used: Set<String>, recent: [String]) -> Question? {
        let inCategories = questions.filter { categories.contains($0.category) }
        var pool = inCategories.filter { !used.contains($0.id) }
        // A very long run can use everything up: start reusing.
        if pool.isEmpty { pool = inCategories }
        let level = pool.filter { $0.difficulty == difficulty }
        if !level.isEmpty { pool = level }
        let seen = Set(recent)
        let fresh = pool.filter { !seen.contains($0.id) }
        return (fresh.isEmpty ? pool : fresh).randomElement()
    }

    /// The same ten questions for everyone on a given date, cycling through the bank before repeating.
    func daily(for date: Date) -> [PresentedQuestion] {
        let day = DayKey.number(for: date)
        var generator = SeededGenerator(seed: UInt64(bitPattern: Int64(day)))
        var picked: [Question] = []
        for (difficulty, count) in [(1, 4), (2, 3), (3, 3)] {
            var fixed = SeededGenerator(seed: UInt64(difficulty) &* 7919)
            let pool = questions.filter { $0.difficulty == difficulty }.shuffled(using: &fixed)
            guard !pool.isEmpty else { continue }
            let start = (day * count) % pool.count
            picked += (0..<count).map { pool[(start + $0 + pool.count) % pool.count] }
        }
        return picked.map { Self.present($0, using: &generator) }
    }

    static func present<G: RandomNumberGenerator>(_ question: Question, using generator: inout G) -> PresentedQuestion {
        let options = question.answers.shuffled(using: &generator)
        return PresentedQuestion(question: question, options: options,
                                 correctIndex: options.firstIndex(of: question.answers[0]) ?? 0)
    }
}

/// SplitMix64: small, deterministic randomness for the daily set.
struct SeededGenerator: RandomNumberGenerator {
    var state: UInt64
    init(seed: UInt64) { state = seed }

    mutating func next() -> UInt64 {
        state &+= 0x9E3779B97F4A7C15
        var z = state
        z = (z ^ (z >> 30)) &* 0xBF58476D1CE4E5B9
        z = (z ^ (z >> 27)) &* 0x94D049BB133111EB
        return z ^ (z >> 31)
    }
}

/// Calendar days in the player's time zone.
enum DayKey {
    static func string(for date: Date) -> String {
        let c = Calendar.current.dateComponents([.year, .month, .day], from: date)
        return String(format: "%04d-%02d-%02d", c.year ?? 0, c.month ?? 0, c.day ?? 0)
    }

    static func number(for date: Date) -> Int {
        var utc = Calendar(identifier: .gregorian)
        utc.timeZone = .gmt
        let c = Calendar.current.dateComponents([.year, .month, .day], from: date)
        let midnight = utc.date(from: c) ?? date
        return Int((midnight.timeIntervalSince1970 / 86_400).rounded(.down))
    }
}
