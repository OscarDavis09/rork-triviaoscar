#!/usr/bin/env python3
"""Synthesises the game's sound effects into TriviaOscar/Resources."""
import math, pathlib, struct, wave

RATE = 44100
out = pathlib.Path(__file__).resolve().parent.parent / "TriviaOscar" / "Resources"

def tone(freq, length, volume=0.35, decay=6.0):
    n = int(RATE * length)
    return [volume * min(1, i / 300) * math.exp(-decay * i / RATE)
            * (math.sin(2 * math.pi * freq * i / RATE) + 0.3 * math.sin(4 * math.pi * freq * i / RATE))
            for i in range(n)]

def mix(notes):
    total = max(int(start * RATE) + len(data) for start, data in notes)
    buf = [0.0] * total
    for start, data in notes:
        for i, v in enumerate(data):
            buf[int(start * RATE) + i] += v
    return buf

def save(name, data):
    with wave.open(str(out / f"{name}.wav"), "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(RATE)
        f.writeframes(b"".join(struct.pack("<h", int(max(-1, min(1, v)) * 32000)) for v in data))

save("correct", mix([(0, tone(659, .35)), (.08, tone(988, .5))]))
save("wrong", mix([(0, tone(196, .3, .4)), (.14, tone(147, .45, .4))]))
save("tick", tone(1200, .07, .2, 50))
save("fanfare", mix([(0, tone(523, .4)), (.12, tone(659, .4)), (.24, tone(784, .4)), (.36, tone(1047, .9, .35, 3.5))]))
