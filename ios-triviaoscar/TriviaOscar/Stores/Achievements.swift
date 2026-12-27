import SwiftUI

/// Add a case, its text and its progress rule to create a new badge.
enum Achievement: String, CaseIterable, Codable, Identifiable {
    case debut, quickThinker, hotStreak, unstoppable, perfectTen, bigScore, marathon, survivor
    case dailyDebut, threeNights, fullWeek, century, scholar, allRounder

    var id: String { rawValue }

    var title: String {
        switch self {
        case .debut: "Opening Night"
        case .quickThinker: "Quick Thinker"
        case .hotStreak: "Hot Streak"
        case .unstoppable: "Unstoppable"
        case .perfectTen: "Perfect Ten"
        case .bigScore: "Headliner"
        case .marathon: "Marathon Mind"
        case .survivor: "Survivor"
        case .dailyDebut: "Tonight's Guest"
        case .threeNights: "Encore"
        case .fullWeek: "Full Week Run"
        case .century: "Century"
        case .scholar: "Scholar"
        case .allRounder: "All-Rounder"
        }
    }

    var detail: String {
        switch self {
        case .debut: "Finish your first game"
        case .quickThinker: "5 correct answers within 3 seconds in one game"
        case .hotStreak: "Answer 5 in a row"
        case .unstoppable: "Answer 10 in a row"
        case .perfectTen: "Score 10/10 in Classic or Daily"
        case .bigScore: "Score 2,000 points in one game"
        case .marathon: "20 correct in one Endless run"
        case .survivor: "Reach level 5 in Survival"
        case .dailyDebut: "Finish a Daily Challenge"
        case .threeNights: "Play 3 days in a row"
        case .fullWeek: "Play 7 days in a row"
        case .century: "100 correct answers"
        case .scholar: "500 correct answers"
        case .allRounder: "A correct answer in all 11 categories"
        }
    }

    var symbol: String {
        switch self {
        case .debut: "theatermasks.fill"
        case .quickThinker: "bolt.fill"
        case .hotStreak: "flame.fill"
        case .unstoppable: "bolt.shield.fill"
        case .perfectTen: "checkmark.seal.fill"
        case .bigScore: "sparkles"
        case .marathon: "infinity"
        case .survivor: "heart.fill"
        case .dailyDebut: "calendar"
        case .threeNights: "repeat"
        case .fullWeek: "7.circle.fill"
        case .century: "100.circle.fill"
        case .scholar: "graduationcap.fill"
        case .allRounder: "circle.hexagongrid.fill"
        }
    }

    var goal: Int {
        switch self {
        case .quickThinker, .hotStreak, .survivor: 5
        case .unstoppable, .perfectTen: 10
        case .marathon: 20
        case .bigScore: 2000
        case .threeNights: 3
        case .fullWeek: 7
        case .century: 100
        case .scholar: 500
        case .allRounder: 11
        case .debut, .dailyDebut: 1
        }
    }
}
