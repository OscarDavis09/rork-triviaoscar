import SwiftUI

/// The theatre backdrop behind a screen.
struct StageBackground: View {
    var intensity: Double = 1

    var body: some View {
        Theme.canvas
            .overlay(alignment: .top) {
                Image("stage")
                    .resizable()
                    .scaledToFill()
                    .opacity(intensity)
                    .allowsHitTesting(false)
            }
            .clipped()
            .ignoresSafeArea()
    }
}

struct Card: ViewModifier {
    var padding: CGFloat = 16

    func body(content: Content) -> some View {
        content
            .padding(padding)
            .background(Theme.surface.opacity(0.94), in: .rect(cornerRadius: Theme.radius, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: Theme.radius, style: .continuous)
                    .stroke(.white.opacity(0.08))
            }
    }
}

extension View {
    func card(padding: CGFloat = 16) -> some View { modifier(Card(padding: padding)) }
    /// Keeps phone proportions on wide windows.
    func readableWidth() -> some View { frame(maxWidth: 560).frame(maxWidth: .infinity) }
}

/// Chunky gold button with a darker bottom edge.
struct GoldButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        let pressed = configuration.isPressed
        configuration.label
            .font(.headline)
            .foregroundStyle(Theme.canvas)
            .padding(.horizontal, 24)
            .frame(minHeight: 56)
            .background(Theme.goldGradient, in: .capsule)
            .offset(y: pressed ? 3 : 0)
            .background(Capsule().fill(Theme.goldDeep).offset(y: 4))
            .animation(.snappy(duration: 0.12), value: pressed)
    }
}

struct PressableStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? 0.96 : 1)
            .animation(.snappy(duration: 0.15), value: configuration.isPressed)
    }
}

/// Glossy rounded square with a white glyph.
struct IconTile: View {
    let symbol: String
    let color: Color
    var size: CGFloat = 64

    var body: some View {
        Image(systemName: symbol)
            .font(.system(size: size * 0.44, weight: .bold))
            .foregroundStyle(.white)
            .frame(width: size, height: size)
            .background(
                LinearGradient(colors: [color.mix(.white, 0.22), color, color.mix(.black, 0.18)],
                               startPoint: .top, endPoint: .bottom),
                in: .rect(cornerRadius: size * 0.28, style: .continuous)
            )
            .accessibilityHidden(true)
    }
}

extension Color {
    /// A simple blend that works on iOS 18.
    func mix(_ other: Color, _ amount: Double) -> Color {
        let a = UIColor(self), b = UIColor(other)
        var r1: CGFloat = 0, g1: CGFloat = 0, b1: CGFloat = 0, a1: CGFloat = 0
        var r2: CGFloat = 0, g2: CGFloat = 0, b2: CGFloat = 0, a2: CGFloat = 0
        a.getRed(&r1, green: &g1, blue: &b1, alpha: &a1)
        b.getRed(&r2, green: &g2, blue: &b2, alpha: &a2)
        return Color(.sRGB, red: r1 + (r2 - r1) * amount, green: g1 + (g2 - g1) * amount,
                     blue: b1 + (b2 - b1) * amount, opacity: 1)
    }
}

struct ConfettiView: View {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var start = Date()

    var body: some View {
        if !reduceMotion {
            TimelineView(.animation) { timeline in
                Canvas { context, size in
                    let t = timeline.date.timeIntervalSince(start)
                    guard t < 3 else { return }
                    let colors: [Color] = [Theme.gold, Color(hex: 0xFFE3A1), Theme.goldDeep, Theme.correct, Theme.text]
                    var random = SeededGenerator(seed: 42)
                    for i in 0..<70 {
                        let x = Double.random(in: 0...1, using: &random) * size.width
                        let delay = Double.random(in: 0...0.5, using: &random)
                        let speed = Double.random(in: 140...320, using: &random)
                        let drift = Double.random(in: -40...40, using: &random)
                        let age = t - delay
                        guard age > 0 else { continue }
                        var piece = context
                        piece.opacity = max(0, 1 - age / 2.4)
                        piece.translateBy(x: x + drift * age, y: -20 + speed * age)
                        piece.rotate(by: .radians(age * drift / 8))
                        piece.fill(Path(CGRect(x: -4, y: -6 * abs(cos(age * 6 + Double(i))), width: 8,
                                               height: 12 * abs(cos(age * 6 + Double(i))))),
                                   with: .color(colors[i % colors.count]))
                    }
                }
            }
            .ignoresSafeArea()
            .allowsHitTesting(false)
            .accessibilityHidden(true)
        }
    }
}
