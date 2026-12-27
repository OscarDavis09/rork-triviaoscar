import SwiftUI

struct BadgeMedal: View {
    let achievement: Achievement
    let unlocked: Bool
    var size: CGFloat = 72

    var body: some View {
        Image(systemName: achievement.symbol)
            .font(.system(size: size * 0.4, weight: .bold))
            .foregroundStyle(unlocked ? .white : Theme.secondary)
            .frame(width: size, height: size)
            .background(unlocked ? AnyShapeStyle(Theme.goldGradient) : AnyShapeStyle(Color.white.opacity(0.07)),
                        in: .circle)
            .overlay { Circle().stroke(unlocked ? Theme.goldDeep : .white.opacity(0.1), lineWidth: 3) }
            .accessibilityHidden(true)
    }
}

struct AwardsView: View {
    @Environment(PlayerStore.self) private var store

    var body: some View {
        NavigationStack {
            ScrollView {
                let count = Achievement.allCases.filter { store.unlockDate($0) != nil }.count
                Text("\(count) of \(Achievement.allCases.count) badges unlocked")
                    .font(.subheadline)
                    .foregroundStyle(Theme.secondary)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(.horizontal, 16)
                    .readableWidth()
                LazyVGrid(columns: [GridItem(.adaptive(minimum: 150), spacing: 12, alignment: .top)], spacing: 12) {
                    ForEach(Achievement.allCases) { achievement in
                        tile(achievement)
                    }
                }
                .padding(16)
                .readableWidth()
            }
            .background(StageBackground(intensity: 0.5))
            .navigationTitle("Awards")
        }
    }

    private func tile(_ achievement: Achievement) -> some View {
        let unlocked = store.unlockDate(achievement) != nil
        let progress = store.progress(achievement)
        return VStack(spacing: 8) {
            BadgeMedal(achievement: achievement, unlocked: unlocked)
            Text(achievement.title).font(.headline).foregroundStyle(Theme.text)
            Text(achievement.detail)
                .font(.caption)
                .foregroundStyle(Theme.secondary)
                .multilineTextAlignment(.center)
                .frame(maxWidth: .infinity, minHeight: 32, alignment: .top)
            if unlocked {
                Text("Unlocked").font(.caption.weight(.semibold)).foregroundStyle(Theme.gold)
            } else {
                ProgressView(value: Double(progress), total: Double(achievement.goal))
                Text("\(progress) / \(achievement.goal)")
                    .font(.caption.monospacedDigit())
                    .foregroundStyle(Theme.secondary)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .card(padding: 14)
        .accessibilityElement(children: .combine)
    }
}
