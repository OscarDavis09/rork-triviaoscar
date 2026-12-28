
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, Crown, GraduationCap, Medal, RotateCcw, Trophy, XCircle, Zap } from "lucide-react";

type Question = {
  subject: string;
  level: string;
  question: string;
  answers: string[];
  correct: number;
  explanation: string;
};

const QUESTIONS: Question[] = [
  // GCSE
  { subject: "Maths", level: "GCSE", question: "What is 15% of 240?", answers: ["24", "30", "36", "40"], correct: 2, explanation: "10% of 240 is 24 and 5% is 12. Together, 15% is 36." },
  { subject: "Maths", level: "GCSE", question: "Solve: 3x + 7 = 22", answers: ["3", "5", "7", "9"], correct: 1, explanation: "Subtract 7 from both sides to get 3x = 15. Divide by 3, so x = 5." },
  { subject: "Maths", level: "GCSE", question: "What is the area of a triangle with base 10 cm and height 6 cm?", answers: ["16 cm²", "30 cm²", "60 cm²", "120 cm²"], correct: 1, explanation: "Area of a triangle = ½ × base × height = ½ × 10 × 6 = 30 cm²." },
  { subject: "English", level: "GCSE", question: "Which technique compares two things using 'like' or 'as'?", answers: ["Metaphor", "Simile", "Personification", "Alliteration"], correct: 1, explanation: "A simile makes a comparison using words such as 'like' or 'as'." },
  { subject: "English", level: "GCSE", question: "What is dramatic irony?", answers: ["A funny ending", "When the audience knows more than a character", "A repeated sound", "A sudden change of setting"], correct: 1, explanation: "Dramatic irony occurs when the audience knows something a character does not." },
  { subject: "English", level: "GCSE", question: "Which word is an example of an adjective?", answers: ["Quickly", "Beautiful", "Running", "Under"], correct: 1, explanation: "An adjective describes a noun. 'Beautiful' describes a person, place or thing." },
  { subject: "Biology", level: "GCSE", question: "Which organelle is the main site of aerobic respiration?", answers: ["Nucleus", "Ribosome", "Mitochondrion", "Cell membrane"], correct: 2, explanation: "Aerobic respiration takes place mainly in the mitochondria, releasing energy for cells." },
  { subject: "Biology", level: "GCSE", question: "What is the function of red blood cells?", answers: ["Fight infection", "Transport oxygen", "Digest food", "Produce hormones"], correct: 1, explanation: "Red blood cells contain haemoglobin, which binds to oxygen and transports it around the body." },
  { subject: "Biology", level: "GCSE", question: "What is the name of the process plants use to make glucose?", answers: ["Respiration", "Transpiration", "Photosynthesis", "Fermentation"], correct: 2, explanation: "Photosynthesis uses light energy to convert carbon dioxide and water into glucose and oxygen." },
  { subject: "Chemistry", level: "GCSE", question: "What is the chemical symbol for sodium?", answers: ["S", "So", "Na", "N"], correct: 2, explanation: "Sodium's symbol is Na, from its Latin name natrium." },
  { subject: "Chemistry", level: "GCSE", question: "What is the pH of a neutral solution at 25°C?", answers: ["0", "5", "7", "14"], correct: 2, explanation: "A neutral solution has a pH of 7 at 25°C." },
  { subject: "Chemistry", level: "GCSE", question: "What type of bonding involves the sharing of electron pairs?", answers: ["Ionic", "Covalent", "Metallic", "Hydrogen"], correct: 1, explanation: "Covalent bonding involves atoms sharing pairs of electrons." },
  { subject: "Physics", level: "GCSE", question: "What is the unit of electrical current?", answers: ["Volt", "Ohm", "Ampere", "Watt"], correct: 2, explanation: "Electrical current is measured in amperes (amps), symbol A." },
  { subject: "Physics", level: "GCSE", question: "What is the equation linking speed, distance and time?", answers: ["Speed = distance ÷ time", "Speed = distance × time", "Speed = time ÷ distance", "Speed = mass × acceleration"], correct: 0, explanation: "Speed is calculated by dividing distance travelled by the time taken." },
  { subject: "Physics", level: "GCSE", question: "Which type of wave is sound in air?", answers: ["Transverse", "Longitudinal", "Electromagnetic", "Stationary"], correct: 1, explanation: "Sound travels through air as a longitudinal wave, with compressions and rarefactions." },

  // A-level
  { subject: "Maths", level: "A-level", question: "Differentiate y = 3x² + 4x - 7.", answers: ["6x + 4", "3x + 4", "6x - 7", "3x² + 4"], correct: 0, explanation: "Using the power rule, the derivative of 3x² is 6x, and the derivative of 4x is 4." },
  { subject: "Maths", level: "A-level", question: "What is the determinant of the matrix [[2, 3], [1, 4]]?", answers: ["5", "8", "11", "2"], correct: 0, explanation: "For a 2×2 matrix, the determinant is ad − bc: (2 × 4) − (3 × 1) = 5." },
  { subject: "Maths", level: "A-level", question: "Evaluate the integral of 6x² with respect to x.", answers: ["12x", "2x³ + C", "3x² + C", "6x³ + C"], correct: 1, explanation: "Integrating 6x² gives 6x³ ÷ 3 = 2x³, plus the constant of integration C." },
  { subject: "English", level: "A-level", question: "What does 'intertextuality' refer to?", answers: ["The use of punctuation", "Relationships between texts", "A text's publication date", "The length of a paragraph"], correct: 1, explanation: "Intertextuality describes the ways texts refer to, echo or influence other texts." },
  { subject: "English", level: "A-level", question: "In literary criticism, what is a 'motif'?", answers: ["A recurring element or idea", "The narrator's biography", "The final paragraph", "A type of rhyme scheme"], correct: 0, explanation: "A motif is a recurring image, idea, symbol or pattern that contributes to a text's meaning." },
  { subject: "English", level: "A-level", question: "What is the term for a narrator who knows the thoughts of all characters?", answers: ["First person", "Unreliable", "Omniscient", "Objective"], correct: 2, explanation: "An omniscient narrator has access to the thoughts and experiences of multiple characters." },
  { subject: "Biology", level: "A-level", question: "Which enzyme joins Okazaki fragments during DNA replication?", answers: ["DNA helicase", "DNA ligase", "DNA polymerase", "RNA polymerase"], correct: 1, explanation: "DNA ligase seals the gaps between Okazaki fragments on the lagging strand." },
  { subject: "Biology", level: "A-level", question: "What is the role of NAD in respiration?", answers: ["It stores genetic information", "It acts as a hydrogen/electron carrier", "It breaks down glucose directly", "It forms cell membranes"], correct: 1, explanation: "NAD accepts hydrogen and electrons, becoming reduced NAD, which carries them to later stages of respiration." },
  { subject: "Biology", level: "A-level", question: "Where does the Calvin cycle take place?", answers: ["Thylakoid membrane", "Stroma", "Cytoplasm", "Mitochondrial matrix"], correct: 1, explanation: "The Calvin cycle takes place in the stroma of chloroplasts." },
  { subject: "Chemistry", level: "A-level", question: "What is the approximate pH of a 0.01 mol dm⁻³ strong monoprotic acid?", answers: ["1", "2", "7", "12"], correct: 1, explanation: "A strong monoprotic acid fully dissociates. A concentration of 0.01 mol dm⁻³ gives [H⁺] = 10⁻² and pH = 2." },
  { subject: "Chemistry", level: "A-level", question: "What is the oxidation state of sulfur in H₂SO₄?", answers: ["+2", "+4", "+6", "−2"], correct: 2, explanation: "Hydrogen contributes +2 and oxygen −8. Sulfur must be +6 for the total to equal zero." },
  { subject: "Chemistry", level: "A-level", question: "What is the shape of a methane molecule?", answers: ["Trigonal planar", "Tetrahedral", "Linear", "Pyramidal"], correct: 1, explanation: "Four bonding pairs around carbon repel equally, giving methane a tetrahedral shape." },
  { subject: "Physics", level: "A-level", question: "What is the SI unit of magnetic flux density?", answers: ["Weber", "Tesla", "Henry", "Farad"], correct: 1, explanation: "Magnetic flux density is measured in teslas (T)." },
  { subject: "Physics", level: "A-level", question: "Which equation describes the photoelectric effect?", answers: ["E = mc²", "hf = Φ + KEmax", "F = ma", "V = IR"], correct: 1, explanation: "Photon energy hf is used to overcome the work function Φ, with the remainder becoming maximum kinetic energy." },
  { subject: "Physics", level: "A-level", question: "What happens to the resistance of a typical metal wire as temperature increases?", answers: ["It decreases", "It increases", "It stays constant", "It becomes zero"], correct: 1, explanation: "Higher temperature causes more lattice vibrations, increasing electron scattering and resistance." },
];

const NAMES = [
  "Alex", "Mia", "Oliver", "Ava", "Leo", "Isla", "Noah", "Freya", "Theo",
  "Amelia", "Jack", "Ella", "Harry", "Grace", "Oscar AI", "Luca", "Sophie", "Ethan", "Zara"
];

const SUBJECTS = ["Maths", "English", "Biology", "Chemistry", "Physics"];

function makeRivals() {
  return NAMES.map((name, index) => ({
    name,
    accuracy: 0.48 + ((index * 17) % 45) / 100,
    speed: 3.5 + ((index * 13) % 75) / 10,
    score: 0,
    correct: 0,
  }));
}

export default function ExamRace() {
  const [level, setLevel] = useState("GCSE");
  const [subject, setSubject] = useState("Maths");
  const [phase, setPhase] = useState<"setup" | "playing" | "feedback" | "results">("setup");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [rivals, setRivals] = useState(makeRivals);
  const [rivalAnswers, setRivalAnswers] = useState(0);

  const current = questions[questionIndex];

  const leaderboard = useMemo(() => [
    { name: "You", score, correct: correctCount, isPlayer: true },
    ...rivals.map((r) => ({ name: r.name, score: r.score, correct: r.correct, isPlayer: false })),
  ].sort((a, b) => b.score - a.score), [score, correctCount, rivals]);

  const playerRank = leaderboard.findIndex((entry) => entry.isPlayer) + 1;

  function startGame() {
    const pool = QUESTIONS.filter((q) => q.level === level && q.subject === subject);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 5));
    setQuestionIndex(0);
    setTimeLeft(15);
    setSelected(null);
    setScore(0);
    setCorrectCount(0);
    setRivals(makeRivals());
    setRivalAnswers(0);
    setPhase("playing");
  }

  function answerQuestion(answer: number | null) {
    if (phase !== "playing" || !current) return;
    setSelected(answer);

    const isCorrect = answer === current.correct;
    const points = isCorrect ? 1000 + timeLeft * 50 : 0;
    if (isCorrect) {
      setScore((value) => value + points);
      setCorrectCount((value) => value + 1);
    }

    setRivals((previous) => previous.map((rival) => {
      const gotItRight = Math.random() < rival.accuracy;
      const responseTime = rival.speed + Math.random() * 4;
      const rivalPoints = gotItRight ? Math.max(100, Math.round(1000 + (15 - responseTime) * 50)) : 0;
      return {
        ...rival,
        score: rival.score + rivalPoints,
        correct: rival.correct + (gotItRight ? 1 : 0),
      };
    }));
    setRivalAnswers(19);
    setPhase("feedback");
  }

  function nextQuestion() {
    if (questionIndex + 1 >= questions.length) {
      setPhase("results");
    } else {
      setQuestionIndex((value) => value + 1);
      setTimeLeft(15);
      setSelected(null);
      setRivalAnswers(0);
      setPhase("playing");
    }
  }

  useEffect(() => {
    if (phase !== "playing") return;
    const timer = window.setTimeout(() => {
      if (timeLeft <= 1) answerQuestion(null);
      else setTimeLeft((value) => value - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [phase, timeLeft, questionIndex]);

  const progress = questions.length ? ((questionIndex + (phase === "feedback" || phase === "results" ? 1 : 0)) / questions.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#0C1427] text-white">
      <header className="border-b border-white/10 bg-[#111D35]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <a href="/" className="flex items-center gap-2 text-sm font-semibold text-white/75 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Interactive Education
          </a>
          <span className="flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs font-bold tracking-wider text-cyan-200">
            <Zap className="h-3.5 w-3.5" /> EXAM RACE
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
        {phase === "setup" && (
          <section className="mx-auto max-w-3xl">
            <div className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-cyan-400/15 text-cyan-300">
                <GraduationCap className="h-9 w-9" />
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">19 rivals. 5 questions. One winner.</p>
              <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-6xl">EXAM RACE</h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Think fast. Get it right. Beat 19 rivals in a race through your revision topics.
              </p>
            </div>

            <div className="mt-10 rounded-3xl border border-white/10 bg-[#14213B] p-6 sm:p-8">
              <h2 className="text-xl font-bold">Choose your challenge</h2>
              <p className="mt-1 text-sm text-slate-400">Select your exam level and subject to get started.</p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {["GCSE", "A-level"].map((item) => (
                  <button key={item} onClick={() => setLevel(item)} className={`rounded-xl border p-4 text-left transition ${level === item ? "border-cyan-300 bg-cyan-300/15 text-white" : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}>
                    <BookOpen className="mb-3 h-5 w-5 text-cyan-300" />
                    <span className="block text-lg font-bold">{item}</span>
                    <span className="mt-1 block text-xs text-slate-400">{item === "GCSE" ? "Build your foundations" : "Take on the advanced challenge"}</span>
                  </button>
                ))}
              </div>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-slate-300">Choose a subject</h3>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SUBJECTS.map((item) => (
                  <button key={item} onClick={() => setSubject(item)} className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${subject === item ? "border-cyan-300 bg-cyan-300/15 text-cyan-100" : "border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"}`}>
                    {item}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-black/20 p-4">
                <div>
                  <p className="font-bold">{level} · {subject}</p>
                  <p className="mt-1 text-xs text-slate-400">5 questions · 15 seconds each · 19 computer-controlled rivals</p>
                </div>
                <button onClick={startGame} className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-6 py-3 font-extrabold text-[#0C1427] transition hover:bg-cyan-200">
                  Start race <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">This is an early question set for practice, not a complete exam specification. The rivals are simulated game opponents, not real students.</p>
            </div>
          </section>
        )}

        {(phase === "playing" || phase === "feedback") && current && (
          <section className="grid gap-6 lg:grid-cols-[1fr_290px]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">{level} · {subject}</p>
                  <h1 className="mt-1 text-2xl font-black sm:text-3xl">Question {questionIndex + 1} <span className="text-slate-500">/ {questions.length}</span></h1>
                </div>
                <div className={`flex items-center gap-2 rounded-xl px-4 py-2 font-black ${timeLeft <= 5 && phase === "playing" ? "bg-red-500/20 text-red-300" : "bg-cyan-300/10 text-cyan-200"}`}>
                  <Clock3 className="h-5 w-5" /> {phase === "feedback" ? "DONE" : `${timeLeft}s`}
                </div>
              </div>

              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-cyan-300 transition-all" style={{ width: `${progress}%` }} />
              </div>

              <div className="mt-7 rounded-3xl border border-white/10 bg-[#14213B] p-6 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Your question</p>
                <h2 className="mt-4 text-2xl font-bold leading-snug sm:text-3xl">{current.question}</h2>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {current.answers.map((answer, index) => {
                    const isCorrect = index === current.correct;
                    const isSelected = selected === index;
                    let style = "border-white/10 bg-white/5 hover:border-cyan-300/60 hover:bg-white/10";
                    if (phase === "feedback" && isCorrect) style = "border-emerald-400 bg-emerald-400/15 text-emerald-100";
                    else if (phase === "feedback" && isSelected) style = "border-red-400 bg-red-400/15 text-red-100";
                    return (
                      <button key={answer} disabled={phase === "feedback"} onClick={() => answerQuestion(index)} className={`flex min-h-16 items-center gap-3 rounded-xl border p-4 text-left font-semibold transition disabled:cursor-default ${style}`}>
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-black/20 text-sm font-black">{String.fromCharCode(65 + index)}</span>
                        {answer}
                        {phase === "feedback" && isCorrect && <CheckCircle2 className="ml-auto h-5 w-5" />}
                        {phase === "feedback" && isSelected && !isCorrect && <XCircle className="ml-auto h-5 w-5" />}
                      </button>
                    );
                  })}
                </div>

                {phase === "feedback" && (
                  <div className="mt-6 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-5">
                    <p className="flex items-center gap-2 font-bold text-cyan-200">
                      {selected === current.correct ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                      {selected === null ? "Time's up!" : selected === current.correct ? "Correct answer!" : "Not quite!"}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">{current.explanation}</p>
                    <p className="mt-3 text-xs text-slate-400">All 19 rivals have submitted their answers.</p>
                    <button onClick={nextQuestion} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-5 py-3 font-bold text-[#0C1427] hover:bg-cyan-200">
                      {questionIndex + 1 === questions.length ? "See final results" : "Next question"} <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <aside className="rounded-3xl border border-white/10 bg-[#14213B] p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-bold">Live leaderboard</h2>
                <Trophy className="h-5 w-5 text-amber-300" />
              </div>
              <div className="mt-4 rounded-xl bg-cyan-300/10 p-3">
                <p className="text-xs text-cyan-200">Your current position</p>
                <p className="mt-1 text-3xl font-black text-white">#{playerRank} <span className="text-sm font-medium text-slate-400">of 20</span></p>
                <p className="mt-1 text-xs text-slate-400">{score.toLocaleString()} points</p>
              </div>
              <div className="mt-4 space-y-2">
                {leaderboard.slice(0, 8).map((entry, index) => (
                  <div key={entry.name} className={`flex items-center gap-2 rounded-lg px-2 py-2 text-sm ${entry.isPlayer ? "bg-cyan-300/15 text-cyan-100" : "text-slate-300"}`}>
                    <span className="w-5 text-xs font-bold text-slate-500">{index + 1}</span>
                    {index === 0 && <Crown className="h-4 w-4 text-amber-300" />}
                    <span className="flex-1 truncate font-semibold">{entry.isPlayer ? "YOU" : entry.name}</span>
                    <span className="text-xs tabular-nums">{entry.score.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">Scores update after each question.</p>
            </aside>
          </section>
        )}

        {phase === "results" && (
          <section className="mx-auto max-w-3xl text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-3xl bg-amber-300/15 text-amber-300">
              <Trophy className="h-11 w-11" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Race complete</p>
            <h1 className="mt-3 text-4xl font-black sm:text-5xl">You finished #{playerRank}!</h1>
            <p className="mt-3 text-slate-300">You beat {20 - playerRank} of the 19 rivals.</p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-[#14213B] p-5">
                <Zap className="mx-auto h-6 w-6 text-cyan-300" />
                <p className="mt-3 text-2xl font-black">{score.toLocaleString()}</p>
                <p className="mt-1 text-xs text-slate-400">Total points</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#14213B] p-5">
                <CheckCircle2 className="mx-auto h-6 w-6 text-emerald-300" />
                <p className="mt-3 text-2xl font-black">{correctCount}/5</p>
                <p className="mt-1 text-xs text-slate-400">Correct answers</p>
              </div>
              <div className="col-span-2 rounded-2xl border border-white/10 bg-[#14213B] p-5 sm:col-span-1">
                <Medal className="mx-auto h-6 w-6 text-amber-300" />
                <p className="mt-3 text-2xl font-black">#{playerRank}</p>
                <p className="mt-1 text-xs text-slate-400">Final position</p>
              </div>
            </div>

            <div className="mt-8 rounded-3xl border border-white/10 bg-[#14213B] p-6 text-left">
              <h2 className="flex items-center gap-2 font-bold"><Trophy className="h-5 w-5 text-amber-300" /> Final leaderboard</h2>
              <div className="mt-4 space-y-2">
                {leaderboard.map((entry, index) => (
                  <div key={entry.name} className={`flex items-center gap-3 rounded-xl px-3 py-3 ${entry.isPlayer ? "border border-cyan-300/30 bg-cyan-300/10" : "bg-white/5"}`}>
                    <span className="w-7 font-black text-slate-500">{index + 1}</span>
                    {index === 0 && <Crown className="h-4 w-4 text-amber-300" />}
                    <span className="flex-1 font-semibold">{entry.isPlayer ? "YOU" : entry.name}</span>
                    <span className="text-xs text-slate-400">{entry.correct} correct</span>
                    <span className="font-bold tabular-nums">{entry.score.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button onClick={startGame} className="inline-flex items-center gap-2 rounded-xl bg-cyan-300 px-6 py-3 font-bold text-[#0C1427] hover:bg-cyan-200">
                <RotateCcw className="h-4 w-4" /> Race again
              </button>
              <button onClick={() => setPhase("setup")} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-bold text-white hover:bg-white/10">
                Change subject
              </button>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        EXAM RACE · A project by Interactive Education · Keep learning, keep racing.
      </footer>
    </div>
  );
}
