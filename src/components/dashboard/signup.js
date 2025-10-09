import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { MathContext } from '../../context/mathContext';

export default function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [userName, setUserName] = useState("")

    const navigate = useNavigate();
    const { logoutLogic, loginLogic, loggedInUser, setLoggedInUser } = useContext(MathContext);

    const handleSubmit = (e) => {
        ;
        e.preventDefault();
        navigate('/signup/select-avatar', {
            state: {
                username: userName,
                email: email,
                password: password
            }
        })

    }

    return (
        <div className=" lg:w-1/2 sm:w-full flex flex-col items-center justify-center border-2 border-orange-200 rounded-md sm:p-10  sm:m-12 lg:ml-32 lg:mr-32  ">
            <div className="mb-16">
                <p className="text-center text-4xl text-orange-600 font-bold">Welcome to NOEMA</p>
                <h2 className="text-center text-3xl font-bold">Signup</h2>
            </div>

            <form onSubmit={handleSubmit} className="w-[35%] grid grid-rows-3 gap-5 mt-0">
                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value) }}
                    required
                    className="border-2 rounded-md w-full focus:ring-2 focus:ring-orange-400 focus:outline-none h-10 pl-2"
                />

                <input
                    type="text"
                    placeholder="Enter user name"
                    value={userName}
                    onChange={(e) => { setUserName(e.target.value) }}
                    required
                    className="border-2 rounded-md w-full focus:ring-2 focus:ring-orange-400 focus:outline-none h-10 pl-2"
                />

                <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); }}
                    required
                    className="border-2 rounded-md w-full focus:ring-2 focus:ring-orange-400 focus:outline-none h-10 pl-2"
                />

                <input
                    type="password"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => {
                        setConfirmPassword(e.target.value)

                    }}
                    required
                    className="border-2 rounded-md w-full focus:ring-2 focus:ring-orange-400 focus:outline-none h-10 pl-2"
                />

                <button type="submit" className="text-xl w-full border-2 rounded-xl bg-orange-700 text-white py-2">Signup</button>
                <Link to="/">
                    <p className="text-center text-orange-500 font-bold"><span className="text-black font-normal">OR</span> Login</p>
                </Link>

            </form>
        </div>
    )
}