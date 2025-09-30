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

export default function Navigation() {
  const { avatars, userAvatar, setUserAvatar, userPassword, users } = useContext(MathContext)

  const Avatar = () => {
    for (let i = 0; i < users.length; i++) {
      if (users[i]['password'] === userPassword) {
        return users[i]['avatar']
      }
    }
  }

  const userName = () => {
    for (let i = 0; i < users.length; i++) {
      if (users[i]['password'] === userPassword) {
        return users[i]['username'];
      }
    }
  }


  return (
    <div className="fixed top-0 left-0 h-screen w-48 bg-white shadow-md p-4 flex flex-col gap-7  ">


      <div className=" flex justify-center mt-5">
        <img src={Noema} alt="Logo for the application" className="h-20 w-20 text-gray-500 " />
      </div>

      {/* <div className="flex items-center gap-2 top-5 left-0">
        <UserCircleIcon className="h-8 w-8 text-gray-500" />
        <span className="text-lg font-large">NAME OF USER</span>
      </div> */}

      <Link to="/home">
        <div className="flex items-center gap-2 hover:bg-orange-400 rounded cursor-pointer">
          <HomeIcon className="h-6 w-6 text-gray-500" />
          <span className="text-sm font-medium">HOME</span>
        </div>
      </Link>

      {/* <Link to="/streaks">
            <div className="flex items-center gap-2 hover:bg-green-300 rounded cursor-pointer">
              <FireIcon className="h-6 w-6 text-orange-500" />
              <span className="text-sm font-medium">STREAKS</span>
            </div>
          </Link> */}

      <Link to="/quiz-home">
        <div className="flex items-center gap-2 hover:bg-orange-400 rounded cursor-pointer">
          <BookOpenIcon className="h-6 w-6 text-gray-500" />
          <span className="text-sm font-medium">QUIZZES</span>
        </div>
      </Link>

      <Link to="/profile">
        <div className="flex items-center gap-2 hover:bg-orange-400 rounded cursor-pointer ">
          <UserCircleIcon className="h-6 w-6 text-gray-500" />
          <span className="text-sm font-medium">PROFILE</span>
        </div>
      </Link>

      <div className="flex items-center gap-2 fixed bottom-0 left-0">
        <p className="h-8 w-full text-4xl pb-12 text-gray-500" >{avatars[Avatar()]}</p>
        {/* <UserCircleIcon /> */}
        <span className=" font-large text-xl font-bold text-orange-600">{userName()}</span>
      </div>

    </div>

  )
}