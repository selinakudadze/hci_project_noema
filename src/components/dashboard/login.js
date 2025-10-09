import React, { useState, useContext, useEffect } from "react";
import { Link } from 'react-router-dom';
import { MathContext } from '../../context/mathContext';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Login() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    // const [credentials, setCredentials] = useState(false)
    const { users, loginLogic } = useContext(MathContext);
    const navigate = useNavigate();
    const location = useLocation();
    const wrongLoginState = location.state || {}





    const handleLogin = (e) => {

        e.preventDefault();

        let loggedUser = null;

        for (let i = 0; i < users.length; i++) {
            if (users[i]['username'] === userName && users[i]['password'] === password) {
                loggedUser = users[i];
                console.log("it's supoosed to work")
                break;
            }
        }
        if (loggedUser) {
            loginLogic(loggedUser);
            navigate('/home');

        } else {
            navigate('/', {
                state: { messageBool: true, message: 'User name or password is incorrect' }
            })
        }
    }

    return (
        <div className=" lg:w-1/2 sm:w-full flex flex-col items-center justify-center border-2 border-orange-200 rounded-md sm:p-10  sm:m-20 lg:ml-32 lg:mr-32  ">
            {wrongLoginState.messageBool && (
                <div className="mb-4 text-red-600 text-center">
                    {wrongLoginState.message}
                </div>
            )}
            <div>

            </div>
            <div className="mb-16">
                <p className="text-center text-4xl font-semibold text-orange-600">Welcome to NOEMA</p>
                <h2 className="text-center font-semibold text-3xl">Login</h2>

            </div>

            <form onSubmit={handleLogin} className="w-2/4 grid grid-rows-3 gap-5 mt-0">
                <input
                    type="text"
                    placeholder="Enter user name"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    className="border-2 rounded-md w-full  h-10 pl-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                />

                <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border-2 rounded-md w-full  h-10 pl-2 focus:ring-2 focus:ring-orange-400 focus:outline-none"
                />

                <button type="submit" className="text-xl w-full border-2 rounded-xl bg-orange-700 text-white">Login</button>

                <Link to='/signup'>
                    <p className="text-center text-orange-500 font-bold"><span className="text-black font-normal">OR</span> Signup</p>
                </Link>

            </form>
        </div>
    )
}