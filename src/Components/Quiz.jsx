import React, { useState, useMemo, useEffect } from "react";
import { getSessionUser, addQuizResult } from "../util/userData";

// Helper to resolve asset URL (Vite/ESM)
const assetUrl = (relPath) => new URL(relPath, import.meta.url).toString();

const ALPHABETS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const numberList = Array.from({ length: 10 }, (_, i) => String(i + 1));
const wordsList = ["HELLO", "PLEASE", "OK", "NO", "YES", "MEET", "NAME"];
const MAX_QUESTIONS = 10;

function shuffle(array) {
  let arr = array.slice();
  let currentIndex = arr.length, temporaryValue, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    temporaryValue = arr[currentIndex];
    arr[currentIndex] = arr[randomIndex];
    arr[randomIndex] = temporaryValue;
  }
  return arr;
}

const quizSections = [
  { id: "Alphabet", name: "Alphabets" },
  { id: "Numbers", name: "Numbers" },
  { id: "Words", name: "Words" },
];

const Quiz = () => {
  const [practiceType, setPracticeType] = useState("Alphabet");

  const pool = useMemo(() => {
    if (practiceType === "Alphabet") {
      return ALPHABETS.map((ch) => ({
        label: ch,
        img: assetUrl(`../assets/SignImages/${ch}.png`),
      }));
    }
    if (practiceType === "Numbers") {
      return numberList.map((num) => ({
        label: num,
        img: assetUrl(`../assets/SignImages/${num}.png`),
      }));
    }
    if (practiceType === "Words") {
      return wordsList.map((word) => ({
        label: word,
        img: assetUrl(`../assets/SignImages/${word}.png`),
      }));
    }
    return [];
  }, [practiceType]);

  const [questions, setQuestions] = useState([]);
  useEffect(() => {
    setQuestions(shuffle(pool).slice(0, MAX_QUESTIONS));
  }, [pool]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
    setScore(0);
    setUserAnswer("");
    setFeedback(null);
    setFinished(false);
  }, [questions]);

  const currentItem = questions[currentIndex];

  const checkAnswer = () => {
    if (!userAnswer.trim()) return;

    const username = getSessionUser();
    if (!username) {
      alert("Please log in to save your quiz progress.");
      return;
    }

    let isCorrect = false;
    if (userAnswer.trim().toUpperCase() === currentItem.label.toUpperCase()) {
      setScore((prev) => prev + 1);
      setFeedback("Correct!");
      isCorrect = true;
    } else {
      setFeedback(`Wrong! Correct: ${currentItem.label}`);
    }

    addQuizResult(username, {
      practiceType,
      questionLabel: currentItem.label,
      answer: userAnswer.trim(),
      correct: isCorrect,
      date: Date.now(),
    });

    setTimeout(() => {
      setFeedback(null);
      setUserAnswer("");
      if (currentIndex + 1 === questions.length) {
        setFinished(true);
      } else {
        setCurrentIndex((idx) => idx + 1);
      }
    }, 1000);
  };

  if (questions.length === 0) return <div>Loading questions...</div>;

  if (finished)
    return (
      <div className="max-w-xl mx-auto p-6 border-4 border-[#2B788B] rounded-xl bg-white shadow-lg text-center">
        <h2 className="text-3xl font-bold text-[#2B788B] mb-4">Quiz Completed!</h2>
        <p className="text-xl mb-6">
          Your Score: {score} / {questions.length}
        </p>
        <button
          onClick={() => setQuestions(shuffle(pool).slice(0, MAX_QUESTIONS))}
          className="bg-[#2B788B] text-white px-6 py-3 font-semibold rounded hover:bg-[#236471]"
        >
          Restart Quiz
        </button>
      </div>
    );

  return (
    <main className="mx-auto mt-24 max-w-5xl mb-16 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3 my-20">
          <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white/80 backdrop-blur shadow-sm">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-[#2B788B]">Quiz Categories</h2>
            </div>
            <nav className="p-3 space-y-2">
              {quizSections.map((section) => {
                const active = practiceType === section.id;
                return (
                  <button
                    key={section.id}
                    onClick={() => setPracticeType(section.id)}
                    className={[
                      "group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-base transition",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400",
                      active
                        ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                        : "text-gray-700 hover:bg-gray-50",
                    ].join(" ")}
                  >
                    <span>{section.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main quiz card */}
        <section className="lg:col-span-9">
          <div className="max-w-xl mx-auto">
            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-[#2B788B]">Progress</span>
                <span className="text-sm font-medium text-[#2B788B]">{Math.round(((currentIndex + (finished ? 1 : 0)) / MAX_QUESTIONS) * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div
                  className="bg-[#2B788B] h-3 rounded-full transition-all"
                  style={{ width: `${((currentIndex + (finished ? 1 : 0)) / MAX_QUESTIONS) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="p-6 border-4 border-[#2B788B] rounded-xl shadow-lg bg-white">
              <h2 className="text-2xl font-bold mb-4 text-[#2B788B]">Quiz: {practiceType}</h2>

              <div className="mb-4 font-semibold flex justify-between">
                <span>
                  Question {currentIndex + 1} / {questions.length}
                </span>
                <span className="text-green-700">Score: {score}</span>
              </div>

              {/* Preview Card */}
              <div className="mb-6 flex justify-center">
                <div className="w-60 h-60 bg-gray-50 border-2 border-gray-200 rounded-xl flex items-center justify-center overflow-hidden shadow">
                  {currentItem?.img ? (
                    <img
                      src={currentItem.img}
                      alt={currentItem.label}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="text-gray-400">No image</span>
                  )}
                </div>
              </div>

              {/* Input answer and submit */}
              <div className="flex gap-2 mb-4">
                <input
                  autoFocus
                  type="text"
                  placeholder="Enter your answer"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") checkAnswer();
                  }}
                  className="flex-grow border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#2B788B]"
                />
                <button
                  onClick={checkAnswer}
                  className="bg-[#2B788B] text-white px-6 py-2 rounded font-semibold hover:bg-[#236471] transition"
                >
                  Submit
                </button>
              </div>

              {feedback && (
                <div
                  className={`mb-4 px-4 py-2 rounded font-semibold ${
                    feedback.startsWith("Correct") ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
                  }`}
                >
                  {feedback}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Quiz;
