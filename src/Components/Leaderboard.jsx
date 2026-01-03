import React, { useState, useEffect } from "react";
import { getAllUsers } from "../util/userData";

const Leaderboard = () => {
  const users = getAllUsers();
  const [scoreboard, setScoreboard] = useState([]);
  const [sortColumn, setSortColumn] = useState("avg");
  const [sortAsc, setSortAsc] = useState(false);

  // Compute scoreboard from users
  useEffect(() => {
    const dataArr = Object.entries(users).map(([name, data]) => {
      const signs = data.uniqueSignsLearned || 0;
      const quizzes = data.quizHistory?.length || 0;
      const correct = data.quizHistory ? data.quizHistory.filter((q) => q.correct).length : 0;
      const avg = quizzes ? Math.round((correct / quizzes) * 100) : 0;
      return { name, signs, quizzes, avg };
    });
    setScoreboard(dataArr);
  }, [users]);

  // Sorting function
  const onSort = (col) => {
    if (sortColumn === col) {
      setSortAsc(!sortAsc);
    } else {
      setSortColumn(col);
      setSortAsc(true);
    }
  };

  const sortedData = scoreboard.slice().sort((a, b) => {
    let comp = 0;
    if (typeof a[sortColumn] === "string") {
      comp = a[sortColumn].localeCompare(b[sortColumn]);
    } else {
      comp = a[sortColumn] - b[sortColumn];
    }
    return sortAsc ? comp : -comp;
  });

  const getArrow = (col) => {
    if (col !== sortColumn) return "↕️";
    return sortAsc ? "⬆️" : "⬇️";
  };

  return (
    <main className="mx-auto max-w-3xl mt-32 mb-16 px-4">
      <h1 className="text-3xl font-bold text-[#2B788B] mb-8">Leaderboard</h1>
      <div className="bg-white border rounded-xl p-6 shadow">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th
                onClick={() => onSort("name")}
                className="border border-gray-300 p-2 text-left cursor-pointer select-none"
                title="Sort by User"
              >
                User {getArrow("name")}
              </th>
              <th
                onClick={() => onSort("signs")}
                className="border border-gray-300 p-2 text-left cursor-pointer select-none"
                title="Sort by Signs Learned"
              >
                Signs Learned {getArrow("signs")}
              </th>
              <th
                onClick={() => onSort("quizzes")}
                className="border border-gray-300 p-2 text-left cursor-pointer select-none"
                title="Sort by Total Quizzes"
              >
                Total Quizzes {getArrow("quizzes")}
              </th>
              <th
                onClick={() => onSort("avg")}
                className="border border-gray-300 p-2 text-left cursor-pointer select-none"
                title="Sort by Accuracy Score"
              >
                Accuracy {getArrow("avg")}
                <span className="ml-1 text-xs text-gray-400">(%, higher is better)</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedData.length === 0 && (
              <tr>
                <td colSpan={4} className="p-4 text-center text-gray-400">
                  No users yet.
                </td>
              </tr>
            )}
            {sortedData.map((s, i) => (
              <tr
                key={s.name}
                className={`cursor-default transition-colors ${
                  i % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-blue-100`}
              >
                <td className="border border-gray-300 p-2 font-medium">{s.name}</td>
                <td className="border border-gray-300 p-2">{s.signs}</td>
                <td className="border border-gray-300 p-2">{s.quizzes}</td>
                <td
                  className={`border border-gray-300 p-2 font-semibold ${
                    s.avg >= 70 ? "text-green-600" : "text-red-600"
                  }`}
                  title={`${s.avg >= 70 ? "Good accuracy" : "Needs improvement"}`}
                >
                  {s.avg}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default Leaderboard;
