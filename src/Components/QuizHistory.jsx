import React, { useState, useEffect } from "react";
import { getSessionUser, getUser } from "../util/userData";

const QuizHistory = () => {
  const [username, setUsername] = useState(null);
  const [quizHistory, setQuizHistory] = useState([]);

  useEffect(() => {
    const currentUser = getSessionUser();
    setUsername(currentUser);
    if (currentUser) {
      const userData = getUser(currentUser);
      if (userData?.quizHistory) {
        setQuizHistory([...userData.quizHistory].reverse()); // reverse to show newest first
      }
    }
  }, []);

  if (!username) {
    return <div className="text-center p-6">Please log in to view quiz history.</div>;
  }

  if (!quizHistory.length) {
    return <div className="text-center p-6">No quiz history to display.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto border rounded-xl p-6 bg-white shadow-lg">
      <h2 className="text-2xl font-semibold text-[#2B788B] mb-4">Quiz History for {username}</h2>
      <table className="min-w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-3 py-2">Date</th>
            <th className="border border-gray-300 px-3 py-2">Type</th>
            <th className="border border-gray-300 px-3 py-2">Question</th>
            <th className="border border-gray-300 px-3 py-2">Your Answer</th>
            <th className="border border-gray-300 px-3 py-2">Correct</th>
          </tr>
        </thead>
        <tbody>
          {quizHistory.map((item, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <td className="border border-gray-300 px-3 py-2">{new Date(item.date).toLocaleString()}</td>
              <td className="border border-gray-300 px-3 py-2">{item.practiceType}</td>
              <td className="border border-gray-300 px-3 py-2">{item.questionLabel}</td>
              <td className="border border-gray-300 px-3 py-2">{item.answer}</td>
              <td className={`border border-gray-300 px-3 py-2 font-semibold ${item.correct ? "text-green-600" : "text-red-600"}`}>
                {item.correct ? "Yes" : "No"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuizHistory;
