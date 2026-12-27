import AVFoundation
import UIKit

/// Sounds and haptics, respecting the player's settings and the silent switch.
final class Feedback {
    static let shared = Feedback()

    enum Sound: String, CaseIterable { case correct, wrong, tick, fanfare }

    var soundOn = true
    var hapticsOn = true
    private var players: [Sound: AVAudioPlayer] = [:]

    private init() {
        try? AVAudioSession.sharedInstance().setCategory(.ambient)
        for sound in Sound.allCases {
            if let url = Bundle.main.url(forResource: sound.rawValue, withExtension: "wav") {
                players[sound] = try? AVAudioPlayer(contentsOf: url)
                players[sound]?.prepareToPlay()
            }
        }
    }

    func play(_ sound: Sound) {
        guard soundOn, let player = players[sound] else { return }
        player.currentTime = 0
        player.play()
    }

    func tap() {
        if hapticsOn { UIImpactFeedbackGenerator(style: .medium).impactOccurred() }
    }

    func tick() {
        play(.tick)
        if hapticsOn { UIImpactFeedbackGenerator(style: .light).impactOccurred() }
    }

    func answer(correct: Bool) {
        play(correct ? .correct : .wrong)
        if hapticsOn { UINotificationFeedbackGenerator().notificationOccurred(correct ? .success : .error) }
    }
}
