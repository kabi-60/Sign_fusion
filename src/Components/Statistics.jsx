import React, { useState, useEffect } from "react";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { getAllUsers, getSessionUser, getUser } from "../util/userData";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

const MAX_QUESTIONS = 10;

const Statistics = () => {
  const [userData, setUserData] = useState(null);
  const [activeUser, setActiveUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);

  useEffect(() => {
    const username = getSessionUser();
    const users = getAllUsers();
    setAllUsers(Object.keys(users));

    if (username && users[username]) {
      setActiveUser(username);
      setUserData(users[username]);
    } else if (Object.keys(users).length > 0) {
      // default to first user
      const firstUser = Object.keys(users)[0];
      setActiveUser(firstUser);
      setUserData(users[firstUser]);
    }
  }, []);

  const handleUserChange = (e) => {
    const selectedUser = e.target.value;
    const data = getUser(selectedUser);
    setActiveUser(selectedUser);
    setUserData(data);
  };

  if (!userData) {
    return (
      <div className="text-center text-gray-500    mt-20">
        No user data found. Please log in or create a user.
      </div>
    );
  }

  const dailyConsistency = userData.practiceStats || Array(MAX_QUESTIONS).fill(0);
  const categoryTime = userData.categoryPracticeMinutes || [0, 0, 0];
  const quizScores = userData.quizHistory?.map((q) => q.correct ? 1 : 0) || [];
  const totalUniqueSigns = userData.uniqueSignsLearned || 0;
  const totalQuizzes = userData.quizHistory?.length || 0;
  const avgScore = quizScores.length
    ? Math.round((quizScores.reduce((a, b) => a + b, 0) / quizScores.length) * 100)
    : 0;

  const streak = [...dailyConsistency].reverse().findIndex((x) => x === 0);

  // Chart Data
  const dailyPracticeData = {
    labels: Array.from({ length: dailyConsistency.length }, (_, i) => `Day ${i + 1}`),
    datasets: [
      {
        label: "Practice Sessions",
        data: dailyConsistency,
        backgroundColor: "#2B788B",
      },
    ],
  };

  const categoryData = {
    labels: ["Alphabets", "Numbers", "Words"],
    datasets: [
      {
        data: categoryTime,
        backgroundColor: ["#2B788B", "#FFD600", "#DA4167"],
      },
    ],
  };

  const quizData = {
    labels: quizScores.map((_, i) => `Quiz ${i + 1}`),
    datasets: [
      {
        label: "Quiz Attempt",
        data: quizScores.map((v) => v * 10),
        borderColor: "#2B788B",
        backgroundColor: "#c2f0ff",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  // Master scoreboard over all users
  const allUsersObj = getAllUsers();
  const scoreboard = Object.entries(allUsersObj).map(([name, data]) => {
    const signs = data.uniqueSignsLearned || 0;
    const quizzes = data.quizHistory?.length || 0;
    const correct = data.quizHistory
      ? data.quizHistory.filter((q) => q.correct).length
      : 0;
    const avg = quizzes ? Math.round((correct / quizzes) * 100) : 0;
    return { name, signs, quizzes, avg };
  });

  return (
    <main className="mx-auto mt-24 max-w-6xl mb-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-[#2B788B] mb-6 flex items-center justify-between">
        My Progress Statistics
        {allUsers.length > 0 && (
          <select
            value={activeUser}
            onChange={handleUserChange}
            className="rounded  border-gray-300 p-2 text-gray-700"
          >
            {allUsers.map((u) => (
              <option key={u} value={u}>
                Hi {u} 🖐️
              </option>
            ))}
          </select>
        )}
      </h1>

      {/* Top stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-blue-50 border-2 border-[#2B788B] rounded-xl shadow p-6 text-center">
          <h3 className="text-4xl font-bold text-[#2B788B]">{totalUniqueSigns}</h3>
          <p className="text-gray-700 font-semibold">Signs Mastered</p>
        </div>
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl shadow p-6 text-center">
          <h3 className="text-4xl font-bold text-[#FFD600]">
            {streak === -1 ? dailyConsistency.length : streak}
          </h3>
          <p className="text-gray-700 font-semibold">Day Streak</p>
        </div>
        <div className="bg-green-50 border-2 border-green-400 rounded-xl shadow p-6 text-center">
          <h3 className="text-4xl font-bold text-green-600">{avgScore}%</h3>
          <p className="text-gray-700 font-semibold">Avg Quiz Accuracy</p>
        </div>
        <div className="bg-purple-50 border-2 border-purple-300 rounded-xl shadow p-6 text-center">
          <h3 className="text-4xl font-bold text-[#8B5CF6]">{totalQuizzes}</h3>
          <p className="text-gray-700 font-semibold">Total Quiz Attempts</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="bg-white border rounded-xl p-6 shadow">
          <h2 className="text-lg font-semibold text-[#2B788B] mb-4">
            Daily Practice Consistency
          </h2>
          <Bar
            data={dailyPracticeData}
            options={{ scales: { y: { beginAtZero: true, max: 5 } } }}
            height={220}
          />
        </div>
        <div className="bg-white border rounded-xl p-6 shadow">
          <h2 className="text-lg font-semibold text-[#2B788B] mb-4">
            Practice Time by Category
          </h2>
          <Doughnut data={categoryData} />
        </div>
      </div>

      <div className="bg-white border rounded-xl p-6 shadow mt-10">
        <h2 className="text-lg font-semibold text-[#2B788B] mb-4">
          Quiz Scores Over Time
        </h2>
        <Line
          data={quizData}
          options={{ scales: { y: { beginAtZero: true, max: 10 } } }}
          height={140}
        />
      </div>

      {/* Master Scoreboard */}
      <div className="bg-white border rounded-xl p-6 shadow mt-12">
        <h2 className="text-2xl font-semibold text-[#2B788B] mb-4">
          Leaderboard - Master Scoreboard
        </h2>
        <table className="min-w-full border-collapse border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border border-gray-300 p-2 text-left">User</th>
              <th className="border border-gray-300 p-2 text-left">Signs Learned</th>
              <th className="border border-gray-300 p-2 text-left">Total Quizzes</th>
              <th className="border border-gray-300 p-2 text-left">Accuracy</th>
            </tr>
          </thead>
          <tbody>
            {scoreboard.map((s, i) => (
              <tr key={s.name} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="border border-gray-300 p-2 font-medium">{s.name}</td>
                <td className="border border-gray-300 p-2">{s.signs}</td>
                <td className="border border-gray-300 p-2">{s.quizzes}</td>
                <td
                  className={`border border-gray-300 p-2 font-semibold ${
                    s.avg >= 70 ? "text-green-600" : "text-red-600"
                  }`}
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

export default Statistics;
