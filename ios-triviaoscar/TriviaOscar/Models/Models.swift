import SwiftUI

enum QuizCategory: String, CaseIterable, Codable, Identifiable {
    // The raw value matches the question file name in scripts/questions.
    case general, history, geography, science, sport, music, screen, business, politics, food, celebrity

    var id: String { rawValue }

    var title: String {
        switch self {
        case .general: "General Knowledge"
        case .history: "History"
        case .geography: "Geography"
        case .science: "Science"
        case .sport: "Sport"
        case .music: "Music"
        case .screen: "Movies & TV"
        case .business: "Business"
        case .politics: "Politics"
        case .food: "Food & Drink"
        case .celebrity: "Celebrity & Entertainment"
        }
    }

    var shortTitle: String {
        switch self {
        case .general: "General"
        case .food: "Food"
        case .celebrity: "Celebrity"
        default: title
        }
    }

    var symbol: String {
        switch self {
        case .general: "questionmark"
        case .history: "building.columns.fill"
        case .geography: "globe.europe.africa.fill"
        case .science: "flask.fill"
        case .sport: "trophy.fill"
        case .music: "music.note"
        case .screen: "movieclapper.fill"
        case .business: "briefcase.fill"
        case .politics: "megaphone.fill"
        case .food: "fork.knife"
        case .celebrity: "star.fill"
        }
    }

    var color: Color {
        switch self {
        case .general: Color(hex: 0x0FB5A6)
        case .history: Color(hex: 0xD98E04)
        case .geography: Color(hex: 0xF0474C)
        case .science: Color(hex: 0x1E95E0)
        case .sport: Color(hex: 0x73B504)
        case .music: Color(hex: 0xEC2F7B)
        case .screen: Color(hex: 0x8250D6)
        case .business: Color(hex: 0x05A45A)
        case .politics: Color(hex: 0x5566E8)
        case .food: Color(hex: 0xF2711C)
        case .celebrity: Color(hex: 0xD6489C)
        }
    }
}

struct Question: Codable, Identifiable, Hashable {
    let id: String
    let category: QuizCategory
    let difficulty: Int
    let text: String
    /// The first answer is the correct one; the app shuffles before showing.
    let answers: [String]
    let explanation: String
}

/// A question with its answers in the order shown to the player.
struct PresentedQuestion: Identifiable {
    let question: Question
    let options: [String]
    let correctIndex: Int
    var id: String { question.id }
}

enum GameMode: String, Codable, CaseIterable, Identifiable {
    case classic, endless, daily, survival

    var id: String { rawValue }

    var title: String {
        switch self {
        case .classic: "Classic"
        case .endless: "Endless"
        case .daily: "Daily Challenge"
        case .survival: "Survival"
        }
    }

    var rules: String {
        switch self {
        case .classic: "10 questions, easy to hard"
        case .endless: "One wrong answer ends it"
        case .daily: "Tonight's 10, one attempt"
        case .survival: "Three lives, faster clock"
        }
    }

    var symbol: String {
        switch self {
        case .classic: "play.fill"
        case .endless: "infinity"
        case .daily: "calendar"
        case .survival: "bolt.fill"
        }
    }

    var color: Color {
        switch self {
        case .classic: Color(hex: 0xE0A11B)
        case .endless: Color(hex: 0x7B3FD1)
        case .daily: Color(hex: 0xF4C453)
        case .survival: Color(hex: 0xEE4245)
        }
    }

    /// Modes with a fixed number of questions.
    var questionLimit: Int? {
        switch self {
        case .classic, .daily: 10
        case .endless, .survival: nil
        }
    }
}
