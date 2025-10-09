import { UserCircleIcon } from '@heroicons/react/24/solid';
import { FireIcon } from '@heroicons/react/24/solid';
import { BookOpenIcon } from "@heroicons/react/24/solid";
import { HomeIcon } from "@heroicons/react/24/solid";
import Noema from "../../assets/noema.png";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,

} from "react-router-dom";
import Dashboard from './Dashboard';
import QuizPage from './quizPage'
import React, { useContext } from 'react';
import { MathContext } from '../../context/mathContext';
import { useNavigate } from 'react-router-dom';
import { Home, BookOpen, User2, Bot } from "lucide-react";
import { ChatUI } from "./chatUI";
import { motion } from 'framer-motion'

export default function Navigation() {
  const { avatars, userAvatar, setUserAvatar, logoutLogic, loginLogic, users, loggedInUser } = useContext(MathContext)
  const navigate = useNavigate();

  const Avatar = () => {
    for (let i = 0; i < users.length; i++) {
      if (users[i]['username'] === loggedInUser['username']) {
        return users[i]['avatar']
      }
    }
  }
  const isLoggedIn = loggedInUser && loggedInUser.username
  const logoutButton = () => {
    logoutLogic();
    navigate('/');

  }

  return (
    <div className="fixed top-0 left-0 h-screen w-48 bg-white shadow-md p-4 flex flex-col gap-7  cursor-pointer">


      <div className=" flex justify-center mt-5">
        <img src={Noema} alt="Logo for the application" className="h-20 w-20 text-gray-500 " />
      </div>

      {/* <div className="flex items-center gap-2 top-5 left-0">
        <UserCircleIcon className="h-8 w-8 text-gray-500" />
        <span className="text-lg font-large">NAME OF USER</span>
      </div> */}

      <Link to="/home">
        <div className="flex items-center gap-2 rounded cursor-pointer p-1.5"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.8 }}>
          <motion.div whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}>
            <Home className="h-6 w-6 " />
          </motion.div>

          <motion.span className="text-sm font-medium" whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}>HOME</motion.span>
        </div>
      </Link>

      {/* <Link to="/streaks">
            <div className="flex items-center gap-2 hover:bg-green-300 rounded cursor-pointer">
              <FireIcon className="h-6 w-6 text-orange-500" />
              <span className="text-sm font-medium">STREAKS</span>
            </div>
          </Link> */}

      <Link to="/quiz-home">
        <div className="flex items-center gap-2 rounded cursor-pointer p-1.5">
          <motion.div whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}><BookOpen className="h-6 w-6" /></motion.div>
          <motion.span className="text-sm font-medium hover:text-orange-600" whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}>QUIZZES</motion.span>
        </div>
      </Link>
      {/* 
      <Link to="/profile">
        <div className="flex items-center gap-2 hover:bg-orange-100 rounded cursor-pointer hover:text-white p-1.5">
          <User2 className="h-6 w-6" />
          <span className="text-sm font-medium">PROFILE</span>
        </div>
      </Link> */}

      <Link to="/math-bot">
        <div className="flex items-center gap-2 rounded cursor-pointer p-1.5">
          <motion.div whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}>
            <Bot className="h-6 w-6 hover:text-gray-950" />
          </motion.div>

          <motion.span className="text-sm font-medium" whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}>NOEMA AI</motion.span>
        </div>
      </Link>
      {isLoggedIn ?
        <div className="flex flex-col items-center justify-center fixed bottom-0 ">
          <div className="flex flex-row ">
            <p className="h-8 w-full text-4xl pb-12 text-gray-500" >{avatars[Avatar()]}</p>
            {/* <UserCircleIcon /> */}
            <span className=" font-large text-2xl font-bold text-orange-600 p-2">{loggedInUser['username']}</span>
          </div>
          <div onClick={() => { logoutButton() }} className="bg-gradient-to-r from-orange-400  to-orange-200 m-2 rounded-md hover:text-white hover:bg-orange-500 cursor-pointer">
            <p className="text-lg font-semibold p-2 ">Logout</p>
          </div>
        </div>
        :
        <div className="flex items-center gap-2 fixed bottom-0 left-0">
          <Link to="/" className="text-orange-600 font-bold pl-10"><span className="text-center">Login</span></Link>

        </div>

      }

    </div>

  )
}