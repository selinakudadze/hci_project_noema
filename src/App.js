import React from 'react';
import './App.css';
import Dashboard from './components/dashboard/Dashboard';
import Navigation from './components/dashboard/navigation';
import Header from './components/dashboard/header';
import Footer from './components/dashboard/footer';
import QuizPageContent from './components/dashboard/quizPageHome';
import {
  BrowserRouter as Router,
  Routes,
  Route,

} from "react-router-dom";
import QuizPage from './components/dashboard/quizPage';
import Levels from './components/dashboard/levels';
import MathProvider from './context/mathProvider';
import Login from './components/dashboard/login';
import Signup from './components/dashboard/signup';
import SelectAvatar from './components/dashboard/selectAvatar';

function App() {
  return (
    <MathProvider>
      <Router>
        {/* items-center */}
        <div className="flex w-contain justify-center min-h-screen bg-gray-100">
          <Header />
          <Navigation />
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/home" element={<Dashboard />} />
            <Route path="/quiz-home" element={<QuizPageContent />} />
            {/* <Route path="/quiz-home/levels" element={<Levels />} /> */}
            <Route path="/quiz-home/levels/:category" element={<Levels />} />

            <Route path="/quiz-home/:category/:level" element={<QuizPage />} />
            {/* <Route path="/profile" element={}/> */}
            {/* <Route path="/streaks" element={}/> */}
            <Route path="/signup/select-avatar" element={<SelectAvatar />} />
          </Routes>

          {/* <Dashboard /> */}
          <Footer />


        </div>
      </Router>
    </MathProvider>

  );
}

export default App;
