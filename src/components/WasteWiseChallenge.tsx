import { useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  GraduationCap,
  Layers,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  DIFFICULTY_LEVELS,
  getDifficultyMeta,
  getQuestionsByDifficulty,
  type ChallengeDifficulty,
} from '../data/challengeData';

const BEST_SCORES_KEY = 'binwise_challenge_best_scores_v1';
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type BestScoresMap = Partial<Record<ChallengeDifficulty, number>>;

function loadBestScores(): BestScoresMap {
  try {
    const raw = window.localStorage.getItem(BEST_SCORES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const record = parsed as Record<string, unknown>;
    const clean: BestScoresMap = {};
    for (const level of DIFFICULTY_LEVELS) {
      const value = record[level.id];
      if (typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 5) {
        clean[level.id] = value;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function saveBestScores(scores: BestScoresMap): void {
  try {
    window.localStorage.setItem(BEST_SCORES_KEY, JSON.stringify(scores));
  } catch {
    // Ignore storage errors gracefully
  }
}

function getCompletionMessage(
  score: number,
  total: number,
  difficulty: ChallengeDifficulty
): string {
  const ratio = score / total;
  if (ratio === 1) {
    return difficulty === 'advanced'
      ? 'Outstanding! You mastered even the trickiest hazardous, packaging, and recycling rules.'
      : difficulty === 'intermediate'
        ? 'Perfect score! You know how to prep items and spot contamination traps. Ready for Advanced?'
        : 'Perfect start! You have the sorting basics down—try Intermediate next.';
  }
  if (ratio >= 0.8) {
    return 'Strong result! Just one tricky rule slipped past—review the explanations or try the next level.';
  }
  if (ratio >= 0.6) {
    return 'Nice effort! You understand most key rules, and a quick replay will lock in the rest.';
  }
  return 'Good warm-up! Tricky materials like grease, batteries, and mixed packaging surprise lots of people—try again to beat your score.';
}

export function WasteWiseChallenge() {
  const [difficulty, setDifficulty] = useState<ChallengeDifficulty | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [bestScores, setBestScores] = useState<BestScoresMap>(() => loadBestScores());

  const questions = difficulty ? getQuestionsByDifficulty(difficulty) : [];
  const currentQuestion = questions[questionIndex] ?? null;
  const activeMeta = difficulty ? getDifficultyMeta(difficulty) : null;

  const startDifficulty = (level: ChallengeDifficulty) => {
    setDifficulty(level);
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsComplete(false);
  };

  const handleRestartQuiz = () => {
    if (!difficulty) return;
    startDifficulty(difficulty);
  };

  const handleChooseAnotherDifficulty = () => {
    setDifficulty(null);
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsComplete(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!difficulty) return;
    if (questionIndex + 1 >= questions.length) {
      setIsComplete(true);
      const existingBest = bestScores[difficulty] ?? 0;
      if (score > existingBest) {
        const updated: BestScoresMap = { ...bestScores, [difficulty]: score };
        setBestScores(updated);
        saveBestScores(updated);
      }
    } else {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const progressPercent =
    questions.length > 0
      ? Math.round(((questionIndex + (selectedOption !== null ? 1 : 0)) / questions.length) * 100)
      : 0;

  return (
    <section
      id="waste-wise-challenge"
      aria-labelledby="challenge-heading"
      className="max-w-6xl mx-auto px-5 sm:px-8 scroll-mt-24"
    >
      <div className="bg-white rounded-3xl border border-[#DDE3D8] p-6 sm:p-8 lg:p-10 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#EAECE4]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#1F6E4A] inline-flex items-center gap-2">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              Educational Quiz
            </p>
            <h2
              id="challenge-heading"
              className="font-display text-2xl sm:text-[2.1rem] font-bold tracking-tight text-[#162B20]"
            >
              Waste Wise Challenge
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4F6357] leading-relaxed">
              Test your sorting skills across wet waste, dry recyclable and residual
              waste, e-waste, hazardous waste, recycling practices, and waste
              reduction. Every level features 5 unique questions.
            </p>
          </div>

          {difficulty && activeMeta && (
            <button
              type="button"
              onClick={handleChooseAnotherDifficulty}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF8F2] border border-[#CDD7CA] hover:border-[#1F6E4A] text-sm font-semibold text-[#162B20] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <Layers className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
              Change Difficulty
            </button>
          )}
        </div>

        {/* Mode 1: Difficulty Selector */}
        {!difficulty && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {DIFFICULTY_LEVELS.map((level) => {
              const best = bestScores[level.id];
              return (
                <article
                  key={level.id}
                  className={`rounded-2xl border ${level.borderClass} bg-[#FAF8F2] p-6 flex flex-col justify-between gap-5 transition-colors hover:border-[#1F6E4A]/60`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold ${level.surfaceClass} ${level.textClass}`}
                      >
                        {level.label}
                      </span>
                      <span className="text-xs font-mono tabular-nums text-[#617368]">
                        5 questions
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-[#162B20]">
                        {level.tagline}
                      </h3>
                      <p className="text-sm text-[#4F6357] leading-relaxed">
                        {level.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E4E8DF] space-y-3">
                    {typeof best === 'number' && (
                      <p className="text-xs text-[#4F6357] flex items-center gap-1.5 font-mono tabular-nums">
                        <Trophy className="w-3.5 h-3.5 text-[#B36B18]" aria-hidden="true" />
                        Best score: {best}/5
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => startDifficulty(level.id)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] active:scale-[0.99] text-white text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] focus-visible:ring-offset-2"
                    >
                      Start {level.label}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Mode 2: Active Quiz (One Question at a Time) */}
        {difficulty && activeMeta && !isComplete && currentQuestion && (
          <div className="animate-settle space-y-6">
            {/* Progress & Score Bar */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${activeMeta.surfaceClass} ${activeMeta.textClass}`}
                  >
                    {activeMeta.label}
                  </span>
                  <span className="text-[#4F6357] text-xs sm:text-sm font-medium">
                    Question{' '}
                    <span className="font-mono tabular-nums font-semibold text-[#162B20]">
                      {questionIndex + 1}
                    </span>{' '}
                    of{' '}
                    <span className="font-mono tabular-nums font-semibold text-[#162B20]">
                      {questions.length}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#4F6357]">
                  <span>
                    Topic:{' '}
                    <strong className="text-[#162B20] font-semibold">
                      {currentQuestion.topic}
                    </strong>
                  </span>
                  <span aria-hidden="true" className="text-[#94A39B]">·</span>
                  <span>
                    Score:{' '}
                    <strong className="font-mono tabular-nums text-[#162B20]">
                      {score}/{questions.length}
                    </strong>
                  </span>
                </div>
              </div>

              <div
                className="w-full h-2 rounded-full bg-[#ECEFE8] overflow-hidden"
                role="progressbar"
                aria-valuenow={questionIndex + 1}
                aria-valuemin={1}
                aria-valuemax={questions.length}
                aria-label="Quiz progress"
              >
                <div
                  className="h-full rounded-full bg-[#1F6E4A] transition-all duration-300"
                  style={{ width: `${Math.max(progressPercent, 20)}%` }}
                />
              </div>
            </div>

            {/* Question Prompt */}
            <div className="rounded-2xl bg-[#FAF8F2] border border-[#E4E8DF] p-5 sm:p-7 space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-[#162B20] leading-snug">
                {currentQuestion.question}
              </h3>

              {/* Four Multiple-Choice Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentQuestion.options.map((option, optionIdx) => {
                  const isChosen = selectedOption === optionIdx;
                  const isCorrect = optionIdx === currentQuestion.correctIndex;

                  let buttonClasses =
                    'bg-white border-[#DDE3D8] hover:border-[#1F6E4A] text-[#162B20]';
                  let badgeClasses = 'bg-[#EDF3EC] text-[#1F6E4A]';

                  if (selectedOption !== null) {
                    if (isCorrect) {
                      buttonClasses =
                        'bg-[#EAF5EE] border-[#1F6E4A] text-[#143B28] ring-2 ring-[#1F6E4A]/20';
                      badgeClasses = 'bg-[#1F6E4A] text-white';
                    } else if (isChosen && !isCorrect) {
                      buttonClasses =
                        'bg-[#FCECE9] border-[#9B3322] text-[#6F1F14]';
                      badgeClasses = 'bg-[#9B3322] text-white';
                    } else {
                      buttonClasses =
                        'bg-white border-[#E8ECE5] text-[#6E8075] opacity-75';
                      badgeClasses = 'bg-[#F2F0E6] text-[#6E8075]';
                    }
                  }

                  return (
                    <button
                      key={`${currentQuestion.id}-opt-${optionIdx}`}
                      type="button"
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectOption(optionIdx)}
                      className={`min-h-[68px] p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-all disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6E4A] ${buttonClasses}`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-mono text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${badgeClasses}`}
                        aria-hidden="true"
                      >
                        {OPTION_LETTERS[optionIdx]}
                      </span>
                      <span className="text-sm sm:text-[15px] font-medium leading-snug">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Immediate Feedback & Explanation */}
              {selectedOption !== null && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`animate-settle rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'bg-[#EAF5EE] border-[#C6E2CF]'
                      : 'bg-[#FCECE9] border-[#E7BDB5]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {selectedOption === currentQuestion.correctIndex ? (
                      <CheckCircle2
                        className="w-5 h-5 text-[#1F6E4A] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="w-5 h-5 text-[#9B3322] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-1">
                      <p
                        className={`text-sm font-bold ${
                          selectedOption === currentQuestion.correctIndex
                            ? 'text-[#143B28]'
                            : 'text-[#6F1F14]'
                        }`}
                      >
                        {selectedOption === currentQuestion.correctIndex
                          ? 'Correct!'
                          : `Not quite — the correct answer is ${OPTION_LETTERS[currentQuestion.correctIndex]}.`}
                      </p>
                      <p className="text-sm text-[#2D4437] leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                  >
                    {questionIndex + 1 >= questions.length
                      ? 'View Final Score'
                      : 'Next Question'}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Mode 3: Completion Summary */}
        {difficulty && activeMeta && isComplete && (
          <div className="animate-settle rounded-2xl bg-[#EDF3EC] border border-[#D4E2D3] p-7 sm:p-10 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-white text-[#1F6E4A] flex items-center justify-center border border-[#C6E2CF]">
              {score === questions.length ? (
                <Sparkles className="w-8 h-8" aria-hidden="true" />
              ) : (
                <Award className="w-8 h-8" aria-hidden="true" />
              )}
            </div>

            <div className="space-y-2 max-w-lg mx-auto">
              <p className={`text-xs font-semibold ${activeMeta.textClass}`}>
                {activeMeta.label} Level Complete
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#162B20] tabular-nums">
                {score} / {questions.length}{' '}
                <span className="text-xl sm:text-2xl text-[#1F6E4A]">
                  ({Math.round((score / questions.length) * 100)}%)
                </span>
              </h3>
              <p className="text-sm sm:text-[15px] text-[#3F5347] leading-relaxed">
                {getCompletionMessage(score, questions.length, difficulty)}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1F6E4A] hover:bg-[#18573B] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Restart Quiz
              </button>

              <button
                type="button"
                onClick={handleChooseAnotherDifficulty}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#C6D5C4] hover:border-[#1F6E4A] text-[#162B20] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Layers className="w-4 h-4 text-[#1F6E4A]" aria-hidden="true" />
                Choose Another Difficulty
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
