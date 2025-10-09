import React, { useContext } from 'react';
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
  useLocation

} from "react-router-dom";
import QuizPage from './components/dashboard/quizPage';
import Levels from './components/dashboard/levels';
import MathProvider from './context/mathProvider';
import Login from './components/dashboard/login';
import Signup from './components/dashboard/signup';
import SelectAvatar from './components/dashboard/selectAvatar';
import Congratulations from './components/dashboard/congratulationsMessage';
import FailureMessage from './components/dashboard/apologyMessage';
import ChatUI from './components/dashboard/chatUI';
import { BreadCrumbs } from 'react-breadcrumbs-dynamic';
import { BreadCrumbProvider } from './context/breadcrumbs';


function Layout({ children }) {

  const location = useLocation();

  const noNavRoutes = ["/", "/signup", "/signup/select-avatar"];
  const hideLayout = noNavRoutes.includes(location.pathname);

  return (
    <BreadCrumbProvider>
      <div className="flex w-contain justify-center min-h-screen bg-gray-100">
        {!hideLayout && <Header />}
        {!hideLayout && <Navigation />}
        <div className="flex-1">{children}</div>
        {!hideLayout && <Footer />}
      </div>
    </BreadCrumbProvider>
  )
}
function App() {
  return (
    <MathProvider>
      <BreadCrumbProvider>
        <Router>
          <Layout>

            <div className="flex w-contain justify-center min-h-screen bg-gray-100">
              {/* <Header /> */}
              {/* <Navigation /> */}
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
                <Route path="/celebrate" element={<Congratulations />} />
                <Route path="/failure" element={<FailureMessage />} />
                <Route path="/math-bot" element={<ChatUI />} />


              </Routes>


              {/* <Dashboard /> */}
              {/* <Footer /> */}


            </div>
          </Layout>
        </Router>
      </BreadCrumbProvider>
    </MathProvider>

  );
}

export default App;
