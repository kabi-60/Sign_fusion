// userData.js - localStorage helpers for user management and tracking

// Get all users object from localStorage
export const getAllUsers = () => {
  return JSON.parse(localStorage.getItem("sign_users") || "{}");
};

// Save all users object to localStorage
export const saveAllUsers = (users) => {
  localStorage.setItem("sign_users", JSON.stringify(users));
};

// Create a new user; returns false if username exists
export const createUser = (user) => {
  const users = getAllUsers();
  if (users[user.username]) return false; // user exists
  users[user.username] = {
    ...user,
    quizHistory: [],
    practiceStats: Array(30).fill(0), // default 30 days practice
    categoryPracticeMinutes: [0, 0, 0], // Alphabets, Numbers, Words
    uniqueSignsLearned: 0,
  };
  saveAllUsers(users);
  return true;
};

// Get user object by username
export const getUser = (username) => {
  const users = getAllUsers();
  return users[username] || null;
};

// Set current session user
export const setSessionUser = (username) => {
  localStorage.setItem("sign_current_user", username);
};

// Get current session user
export const getSessionUser = () => {
  return localStorage.getItem("sign_current_user");
};

// Log out current session user
export const logoutUser = () => {
  localStorage.removeItem("sign_current_user");
};

// Update any user fields (partial update)
export const updateUserData = (username, update) => {
  const users = getAllUsers();
  if (!users[username]) return false;
  users[username] = { ...users[username], ...update };
  saveAllUsers(users);
  return true;
};

// Add quiz result and update related stats for user
export const addQuizResult = (username, quizAttempt) => {
  const users = getAllUsers();
  if (!users[username]) return false;
  if (!Array.isArray(users[username].quizHistory)) users[username].quizHistory = [];
  users[username].quizHistory.push(quizAttempt);

  // Update category practice minutes
  const categories = ["Alphabet", "Numbers", "Words"];
  const catIndex = categories.indexOf(quizAttempt.practiceType);
  if (!Array.isArray(users[username].categoryPracticeMinutes)) {
    users[username].categoryPracticeMinutes = [0, 0, 0];
  }
  users[username].categoryPracticeMinutes[catIndex] = (users[username].categoryPracticeMinutes[catIndex] || 0) + 1;

  // Increment uniqueSignsLearned for correct answers
  if (quizAttempt.correct === true) {
    users[username].uniqueSignsLearned = (users[username].uniqueSignsLearned || 0) + 1;
  }

  // Update practiceStats for daily consistency
  if (!Array.isArray(users[username].practiceStats)) {
    users[username].practiceStats = Array(30).fill(0);
  }

  // Increment practice count for today - here assumed last index, for demo only
  let practiceStats = users[username].practiceStats;
  practiceStats[practiceStats.length - 1] = (practiceStats[practiceStats.length - 1] || 0) + 1;
  users[username].practiceStats = practiceStats;

  saveAllUsers(users);
  return true;
};
