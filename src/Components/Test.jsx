import React, { useState } from "react";

const practiceTypes = [
  { id: "Alphabet", label: "Alphabets" },
  { id: "Numbers", label: "Numbers" },
  { id: "Words", label: "Words" },
];

// Card style selector + quiz starter
function Test() {
  const [selectedType, setSelectedType] = useState(null);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-8 text-[#2B788B]">Select Quiz Practice Type</h1>

      {!selectedType && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {practiceTypes.map((type) => (
            <div
              key={type.id}
              onClick={() => setSelectedType(type.id)}
              className="cursor-pointer bg-white shadow-lg rounded-xl p-8 flex flex-col items-center justify-center hover:shadow-2xl transition"
            >
              <span className="mb-4 text-5xl font-extrabold text-[#2B788B]">{type.label[0]}</span>
              <h2 className="text-xl font-semibold text-gray-800">{type.label}</h2>
            </div>
          ))}
        </div>
      )}

      {selectedType && (
        <div>
          <button
            onClick={() => setSelectedType(null)}
            className="mb-6 px-4 py-2 bg-gray-200 rounded font-semibold hover:bg-gray-300"
          >
            ← Back to selection
          </button>

          {/* Load the Quiz component for the selected practice type */}
          <Quiz practiceType={selectedType} />
        </div>
      )}
    </div>
  );
}

// Quiz Component same as before (import or define here)
const ALPHABETS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const numberList = Array.from({ length: 10 }, (_, i) => String(i + 1));
const wordsList = ["HELLO", "PLEASE", "OK", "NO", "YES", "MEET", "NAME"];
const MAX_QUESTIONS = 10;

const assetUrl = (relPath) => new URL(relPath, import.meta.url).toString();

function shuffle(array) {
  let arr = array.slice();
  let currentIndex = arr.length;
  let temporaryValue, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    temporaryValue = arr[currentIndex];
    arr[currentIndex] = arr[randomIndex];
    arr[randomIndex] = temporaryValue;
  }
  return arr;
}

const Quiz = ({ practiceType }) => {
  const pool = React.useMemo(() => {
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

  const [questions, setQuestions] = React.useState([]);
  React.useEffect(() => {
    setQuestions(shuffle(pool).slice(0, MAX_QUESTIONS));
  }, [pool]);

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [userAnswer, setUserAnswer] = React.useState("");
  const [score, setScore] = React.useState(0);
  const [feedback, setFeedback] = React.useState(null);
  const [finished, setFinished] = React.useState(false);

  React.useEffect(() => {
    setCurrentIndex(0);
    setScore(0);
    setUserAnswer("");
    setFeedback(null);
    setFinished(false);
  }, [questions]);

  const currentItem = questions[currentIndex];

  const checkAnswer = () => {
    if (!userAnswer.trim()) return;
    if (userAnswer.trim().toUpperCase() === currentItem.label.toUpperCase()) {
      setScore((prev) => prev + 1);
      setFeedback("Correct!");
    } else {
      setFeedback(`Wrong! Correct: ${currentItem.label}`);
    }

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

  if (questions.length === 0) return <div>Loading Questions...</div>;

  if (finished)
    return (
      <div className="max-w-xl mx-auto p-6 border-4 border-[#2B788B] rounded-xl bg-white shadow-lg text-center">
        <h2 className="text-3xl font-bold text-[#2B788B] mb-4">Quiz Completed!</h2>
        <p className="text-xl mb-6">Your Score: {score} / {questions.length}</p>
        <button
          onClick={() => {
            setQuestions(shuffle(pool).slice(0, MAX_QUESTIONS));
            setFinished(false);
            setScore(0);
            setCurrentIndex(0);
          }}
          className="bg-[#2B788B] text-white px-6 py-3 font-semibold rounded hover:bg-[#236471]"
        >
          Restart Quiz
        </button>
      </div>
    );

  return (
    <div className="max-w-xl mx-auto p-6 border-4 border-[#2B788B] rounded-xl shadow-lg bg-white">
      <h2 className="text-2xl font-bold mb-4 text-[#2B788B]">Quiz Practice: {practiceType}</h2>

      <div className="mb-4 font-semibold">
        Question {currentIndex + 1} / {questions.length}
      </div>

      <div className="flex justify-center mb-6">
        <img src={currentItem.img} alt="question" className="h-48 object-contain border rounded" />
      </div>

      <input
        type="text"
        placeholder="Enter your answer"
        value={userAnswer}
        onChange={(e) => setUserAnswer(e.target.value)}
        onKeyDown={(e) => { if(e.key === "Enter") checkAnswer(); }}
        className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#2B788B] mb-4"
        autoFocus
      />

      <button
        onClick={checkAnswer}
        className="w-full bg-[#2B788B] hover:bg-[#236471] text-white py-2 rounded font-semibold"
      >
        Submit
      </button>

      {feedback && (
        <div
          className={`mt-4 p-3 rounded font-semibold ${
            feedback === "Correct!" ? "bg-green-200 text-green-800" : "bg-red-200 text-red-800"
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  );
};

export default Test;
