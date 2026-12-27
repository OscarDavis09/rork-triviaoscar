import SwiftUI

extension Color {
    init(hex: UInt32) {
        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255,
                  blue: Double(hex & 0xFF) / 255, opacity: 1)
    }
}

enum Theme {
    static let canvas = Color(hex: 0x0F0C14)
    static let surface = Color(hex: 0x1C1826)
    static let text = Color(hex: 0xF7F1E3)
    static let secondary = Color(hex: 0xA39DB0)
    static let gold = Color(hex: 0xF4C453)
    static let goldDeep = Color(hex: 0xC98F22)
    static let correct = Color(hex: 0x35D49A)
    static let wrong = Color(hex: 0xFF5A5F)
    static let goldGradient = LinearGradient(colors: [Color(hex: 0xFFD876), Color(hex: 0xEDAE33)],
                                             startPoint: .top, endPoint: .bottom)
    static let radius: CGFloat = 20
}
