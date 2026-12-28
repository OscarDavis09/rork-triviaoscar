
import { useEffect, useMemo, useState } from "react";

type Question = {
  subject: string;
  level: "GCSE" | "A-level";
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
};

const QUESTIONS: Question[] = [
  // GCSE
  { subject: "Maths", level: "GCSE", question: "What is 15% of 200?", answers: ["20", "25", "30", "35"], correct: 2, explanation: "15% of 200 = 0.15 × 200 = 30." },
  { subject: "Maths", level: "GCSE", question: "Solve: 3x + 7 = 22.", answers: ["3", "5", "7", "9"], correct: 1, explanation: "Subtract 7, then divide by 3. x = 5." },
  { subject: "English", level: "GCSE", question: "What is a metaphor?", answers: ["A direct comparison", "An exaggeration", "A sound word", "A repeated vowel"], correct: 0, explanation: "A metaphor describes something as something else to create meaning." },
  { subject: "English", level: "GCSE", question: "Which word is an adjective?", answers: ["Quickly", "Beautiful", "Running", "Happiness"], correct: 1, explanation: "Beautiful is an adjective because it describes a noun." },
  { subject: "Biology", level: "GCSE", question: "Where does aerobic respiration mainly take place?", answers: ["Nucleus", "Ribosome", "Mitochondria", "Cell membrane"], correct: 2, explanation: "Aerobic respiration takes place mainly in the mitochondria." },
  { subject: "Biology", level: "GCSE", question: "What is the function of red blood cells?", answers: ["Fight infection", "Carry oxygen", "Clot blood", "Produce hormones"], correct: 1, explanation: "Haemoglobin in red blood cells binds to and transports oxygen." },
  { subject: "Chemistry", level: "GCSE", question: "What is the chemical symbol for sodium?", answers: ["S", "So", "Na", "N"], correct: 2, explanation: "Sodium has the chemical symbol Na." },
  { subject: "Chemistry", level: "GCSE", question: "What is the pH of a neutral solution at room temperature?", answers: ["0", "5", "7", "14"], correct: 2, explanation: "A neutral solution has a pH of 7." },
  { subject: "Physics", level: "GCSE", question: "What is the unit of electrical current?", answers: ["Volt", "Ampere", "Ohm", "Watt"], correct: 1, explanation: "Electrical current is measured in amperes (A)." },
  { subject: "Physics", level: "GCSE", question: "What is the equation for speed?", answers: ["Distance ÷ time", "Mass × acceleration", "Force ÷ area", "Energy × time"], correct: 0, explanation: "Speed = distance travelled divided by time taken." },

  // A-level
  { subject: "Maths", level: "A-level", question: "Differentiate y = 3x² + 4x.", answers: ["6x + 4", "3x + 4", "6x² + 4", "3x² + 4"], correct: 0, explanation: "Using the power rule, dy/dx = 6x + 4." },
  { subject: "Maths", level: "A-level", question: "What is the integral of 2x?", answers: ["2", "x² + C", "2x² + C", "x + C"], correct: 1, explanation: "Integrating 2x gives x² + C." },
  { subject: "English", level: "A-level", question: "What is dramatic irony?", answers: ["The audience knows more than a character", "A humorous metaphor", "An unexpected rhyme", "A change in narrator"], correct: 0, explanation: "Dramatic irony occurs when the audience knows something a character does not." },
  { subject: "English", level: "A-level", question: "What is a semantic field?", answers: ["A type of rhyme", "A group of related words", "A narrative viewpoint", "A sentence structure"], correct: 1, explanation: "A semantic field is a group of words linked by meaning." },
  { subject: "Biology", level: "A-level", question: "Which enzyme joins Okazaki fragments?", answers: ["Amylase", "DNA ligase", "Lipase", "Catalase"], correct: 1, explanation: "DNA ligase joins Okazaki fragments during DNA replication." },
  { subject: "Biology", level: "A-level", question: "What is the role of ATP in cells?", answers: ["Store genetic information", "Provide immediate energy", "Transport oxygen", "Digest proteins"], correct: 1, explanation: "ATP acts as an immediate energy source for cellular processes." },
  { subject: "Chemistry", level: "A-level", question: "What is the oxidation state of sulfur in H₂SO₄?", answers: ["+2", "+4", "+6", "-2"], correct: 2, explanation: "Two hydrogen atoms total +2 and four oxygens total -8, so sulfur is +6." },
  { subject: "Chemistry", level: "A-level", question: "What is the shape of a methane molecule?", answers: ["Linear", "Trigonal planar", "Tetrahedral", "Pyramidal"], correct: 2, explanation: "Four bonding pairs repel equally, giving methane a tetrahedral shape." },
  { subject: "Physics", level: "A-level", question: "What is the SI unit of magnetic flux density?", answers: ["Tesla", "Weber", "Henry", "Farad"], correct: 0, explanation: "Magnetic flux density is measured in teslas (T)." },
  { subject: "Physics", level: "A-level", question: "What is the gradient of a displacement-time graph?", answers: ["Acceleration", "Velocity", "Force", "Momentum"], correct: 1, explanation: "The gradient of a displacement-time graph gives velocity." },
];

const SUBJECTS = ["Maths", "English", "Biology", "Chemistry", "Physics"];

const RIVALS = [
  "QuizMaster", "EinsteinJr", "Brainiac", "RapidRev", "The Scholar",
  "AlphaMind", "FlashThink", "TopOfClass", "Nova", "The Professor",
  "SpeedySam", "GeniusMode", "AceStudent", "Lightning", "KnowledgeX",
  "ExamPro", "QuickFire", "BrainStorm", "NumberOne",
];

type Stage = "setup" | "playing" | "feedback" | "results";

export default function ExamRace() {
  const [level, setLevel] = useState<"GCSE" | "A-level">("GCSE");
  const [subject, setSubject] = useState("Maths");
  const [stage, setStage] = useState<Stage>("setup");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [raceTime, setRaceTime] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [lastPoints, setLastPoints] = useState(0);

  const current = questions[index];

  useEffect(() => {
    if (stage !== "playing") return;
    if (timeLeft <= 0) {
      setSelected(-1);
      setLastPoints(0);
      setStreak(0);
      setRaceTime((t) => t + 30);
      setStage("feedback");
      setAnswers((previous) => [...previous, false]);
      return;
    }
    const timer = window.setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [stage, timeLeft]);

  const startRace = () => {
    const available = QUESTIONS.filter(
      (q) => q.level === level && q.subject === subject
    );
    const shuffled = [...available].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setIndex(0);
    setScore(0);
    setAnswers([]);
    setSelected(null);
    setTimeLeft(30);
    setRaceTime(0);
    setStreak(0);
    setBestStreak(0);
    setLastPoints(0);
    setStage("playing");
  };

  const chooseAnswer = (answer: number) => {
    if (stage !== "playing") return;
    setSelected(answer);
    const correct = answer === current.correct;
    const nextStreak = correct ? streak + 1 : 0;
    const points = correct ? 500 + Math.round((timeLeft / 30) * 500) + Math.min(streak * 50, 250) : 0;
    setLastPoints(points);
    setStreak(nextStreak);
    setBestStreak((best) => Math.max(best, nextStreak));
    setScore((s) => s + points);
    setAnswers((previous) => [...previous, correct]);
    setRaceTime((t) => t + (30 - timeLeft));
    setStage("feedback");
  };

  const nextQuestion = () => {
    if (index + 1 >= questions.length) {
      setStage("results");
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setTimeLeft(15);
      setStage("playing");
    }
  };

  const rivalScores = useMemo(() => {
    return RIVALS.map((name, rivalIndex) => ({
      name,
      score: Math.max(0, Math.round(score * (0.55 + ((rivalIndex * 37 + index * 13) % 91) / 100))),
    })).sort((a, b) => b.score - a.score);
  }, [score, stage, index]);

  const leaderboard = [
    ...rivalScores,
    { name: "YOU", score },
  ].sort((a, b) => b.score - a.score);

  const position = leaderboard.findIndex((player) => player.name === "YOU") + 1;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-cyan-400 hover:text-cyan-300">← Back to projects</a>

        <header className="mb-8 mt-6 text-center">
          <div className="mb-3 text-5xl">🏁</div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            EXAM <span className="text-cyan-400">RACE</span>
          </h1>
          <p className="mt-3 text-slate-400">
            20 players. One winner. Can you beat all 19 rivals?
          </p>
        </header>

        {stage === "setup" && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="mb-6 grid grid-cols-2 gap-3">
              {(["GCSE", "A-level"] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => setLevel(item)}
                  className={`rounded-xl border p-4 font-bold transition ${
                    level === item
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <h2 className="mb-3 text-lg font-bold">Choose your subject</h2>
            <div className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SUBJECTS.map((item) => (
                <button
                  key={item}
                  onClick={() => setSubject(item)}
                  className={`rounded-xl border p-4 font-semibold transition ${
                    subject === item
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mb-6 rounded-2xl bg-slate-800 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="font-bold">Your competition</span>
                <span className="text-cyan-300">20 players</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {RIVALS.map((name) => (
                  <span key={name} className="rounded-full bg-slate-700 px-3 py-1 text-xs text-slate-300">
                    {name}
                  </span>
                ))}
                <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-bold text-cyan-300">
                  YOU
                </span>
              </div>
            </div>

            <button
              onClick={startRace}
              className="w-full rounded-xl bg-cyan-400 py-4 text-lg font-black text-slate-950 transition hover:bg-cyan-300"
            >
              START THE RACE →
            </button>
            <p className="mt-3 text-center text-xs text-slate-500">
              30 seconds per question · Correct answers always earn points, with a bonus for speed
            </p>
          </section>
        )}

        {(stage === "playing" || stage === "feedback") && current && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <span className="rounded-full bg-cyan-400/15 px-3 py-2 text-sm font-bold text-cyan-300">
                {level} · {subject}
              </span>
              <span className="text-sm text-slate-400">
                Question {index + 1} of {questions.length}
              </span>
            </div>

            <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{ width: `${(index / questions.length) * 100}%` }}
              />
            </div>

            <div className="mb-6 flex items-center justify-between rounded-2xl bg-slate-800 p-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Your score</p>
                <p className="text-2xl font-black text-cyan-300">{score.toLocaleString()}</p>
              </div>
              <div className="text-center">
                <p className="text-xs uppercase tracking-wider text-slate-400">Current streak</p>
                <p className="text-2xl font-black text-amber-300">{streak} 🔥</p>
              </div>
              <div className="text-right">
                <p className="text-xs uppercase tracking-wider text-slate-400">Time available</p>
                <p className="text-3xl font-black tabular-nums text-white">
                  {stage === "feedback" ? "—" : `${timeLeft}s`}
                </p>
              </div>
            </div>

            <h2 className="mb-7 text-2xl font-bold leading-snug sm:text-3xl">
              {current.question}
            </h2>

            <div className="grid gap-3">
              {current.answers.map((answer, i) => {
                const isCorrect = i === current.correct;
                const isSelected = selected === i;
                let style = "border-slate-700 bg-slate-800 hover:border-cyan-400 hover:bg-slate-700";
                if (stage === "feedback" && isCorrect) style = "border-green-400 bg-green-400/15 text-green-300";
                else if (stage === "feedback" && isSelected) style = "border-red-400 bg-red-400/15 text-red-300";

                return (
                  <button
                    key={answer}
                    disabled={stage !== "playing"}
                    onClick={() => chooseAnswer(i)}
                    className={`rounded-xl border p-4 text-left font-semibold transition ${style}`}
                  >
                    <span className="mr-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700 text-sm">
                      {String.fromCharCode(65 + i)}
                    </span>
                    {answer}
                    {stage === "feedback" && isCorrect && <span className="float-right">✓</span>}
                    {stage === "feedback" && isSelected && !isCorrect && <span className="float-right">✕</span>}
                  </button>
                );
              })}
            </div>

            {stage === "feedback" && (
              <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-800 p-5">
                <p className={`mb-2 font-bold ${selected === -1 ? "text-amber-300" : selected === current.correct ? "text-green-400" : "text-red-400"}`}>
                  {selected === -1 ? "Time is up. Take a look at the explanation." : selected === current.correct ? "Correct! Great work." : "Not quite. Keep going!"}
                </p>
                {selected !== -1 && selected === current.correct && (
                  <p className="mb-2 text-sm font-bold text-cyan-300">+{lastPoints.toLocaleString()} points earned</p>
                )}
                {selected !== -1 && selected !== current.correct && (
                  <p className="mb-2 text-sm text-slate-400">No points this time — there is no penalty beyond missing this question.</p>
                )}
                <p className="text-sm leading-relaxed text-slate-300">{current.explanation}</p>
                <button
                  onClick={nextQuestion}
                  className="mt-5 w-full rounded-xl bg-cyan-400 py-3 font-black text-slate-950 hover:bg-cyan-300"
                >
                  {index + 1 === questions.length ? "SEE MY RESULTS →" : "NEXT QUESTION →"}
                </button>
              </div>
            )}
          </section>
        )}

        {stage === "results" && (
          <section className="rounded-3xl border border-slate-700 bg-slate-900 p-6 shadow-xl sm:p-8">
            <div className="text-center">
              <div className="mb-3 text-6xl">{position === 1 ? "🏆" : position <= 5 ? "🥈" : "🏁"}</div>
              <h2 className="text-3xl font-black">RACE COMPLETE!</h2>
              <p className="mt-2 text-slate-400">{level} · {subject}</p>
              <p className="mt-6 text-5xl font-black text-cyan-300">{position}{position === 1 ? "st" : position === 2 ? "nd" : position === 3 ? "rd" : "th"}</p>
              <p className="mt-1 text-slate-400">out of 20 players</p>
              <p className="mt-5 text-2xl font-bold">{score.toLocaleString()} points</p>
              <p className="mt-2 text-slate-400">
                You got {answers.filter(Boolean).length} out of {questions.length} questions correct and beat {20 - position} rivals.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-left sm:grid-cols-3">
                <div className="rounded-xl bg-slate-800 p-4"><p className="text-xs text-slate-400">Accuracy</p><p className="mt-1 text-2xl font-black">{Math.round((answers.filter(Boolean).length / Math.max(questions.length, 1)) * 100)}%</p></div>
                <div className="rounded-xl bg-slate-800 p-4"><p className="text-xs text-slate-400">Best streak</p><p className="mt-1 text-2xl font-black">{bestStreak} 🔥</p></div>
                <div className="col-span-2 rounded-xl bg-slate-800 p-4 sm:col-span-1"><p className="text-xs text-slate-400">Average answer time</p><p className="mt-1 text-2xl font-black">{Math.round(raceTime / Math.max(answers.length, 1))}s</p></div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-4 text-xl font-bold">Final leaderboard</h3>
              <div className="space-y-2">
                {leaderboard.map((player, i) => (
                  <div
                    key={player.name}
                    className={`flex items-center justify-between rounded-xl p-3 ${
                      player.name === "YOU" ? "border border-cyan-400 bg-cyan-400/15" : "bg-slate-800"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 font-bold text-slate-400">{i + 1}.</span>
                      <span className={`font-semibold ${player.name === "YOU" ? "text-cyan-300" : ""}`}>
                        {player.name}
                      </span>
                    </div>
                    <span className="font-bold">{player.score.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStage("setup")}
              className="mt-7 w-full rounded-xl bg-cyan-400 py-4 font-black text-slate-950 hover:bg-cyan-300"
            >
              RACE AGAIN →
            </button>
          </section>
        )}

        <p className="mt-8 text-center text-xs text-slate-600">
          Exam Race · Interactive Education · GCSE and A-level revision
        </p>
      </div>
    </main>
  );
}
