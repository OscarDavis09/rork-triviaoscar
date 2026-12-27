#!/usr/bin/env python3
"""Builds TriviaOscar/Resources/questions.json from scripts/questions/*.txt.

One question per line:  difficulty|question|CORRECT|wrong|wrong|wrong|explanation
difficulty: 1 easy, 2 medium, 3 hard. The file name is the category id.
Answers are shuffled in the app, so the correct one is always written first.
To add questions, append lines and run:  python3 scripts/build_questions.py
"""
import hashlib, json, pathlib, sys

root = pathlib.Path(__file__).resolve().parent
out, seen = [], set()
for path in sorted((root / "questions").glob("*.txt")):
    for number, line in enumerate(path.read_text().splitlines(), 1):
        if not line.strip():
            continue
        parts = [p.strip() for p in line.split("|")]
        where = f"{path.name}:{number}"
        if len(parts) != 7 or parts[0] not in "123" or not all(parts) or len(set(parts[2:6])) != 4:
            sys.exit(f"Bad line {where}: {line}")
        key = hashlib.sha1(parts[1].lower().encode()).hexdigest()[:10]
        if key in seen:
            sys.exit(f"Duplicate question {where}")
        seen.add(key)
        out.append({"id": f"{path.stem}-{key}", "category": path.stem, "difficulty": int(parts[0]),
                    "text": parts[1], "answers": parts[2:6], "explanation": parts[6]})
target = root.parent / "TriviaOscar" / "Resources" / "questions.json"
target.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
print(f"{len(out)} questions written")
