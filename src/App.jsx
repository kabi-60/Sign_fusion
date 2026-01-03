import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./Components/Navbar"
import Home from "./Components/Home/Home"
import Guide from "./Components/Home/Guide"
import Features from "./Components/Features"
import Footer from "./Components/Footer"
import Detect from "./Components/Detect"
import Login from "./Components/Login"
import Course from "./Components/Course"
import Quiz from "./Components/Quiz"
import Statistics from "./Components/Statistics"
import Signup from "./Components/Signup"
import Leaderboard from "./Components/Leaderboard"

const App = () => {
  return (
    <Router>
      <div className="container mx-auto">
        <Navbar />

        <Routes>
          {/* Main Page */}
          <Route
            path="/"
            element={
              <>
                <Home />
                <Features />
                <Guide />
                <Statistics />
                <Footer />
              </>
            }
          />

          {/* /test route -> only Detect component */}
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/login" element={<Login />} />
          <Route path="/guide" element={<Course />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/leaderboard" element={<Leaderboard />} />


        </Routes>
      </div>
    </Router>
  )
}

export default App
