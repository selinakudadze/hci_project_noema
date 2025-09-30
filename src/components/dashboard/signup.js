import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { MathContext } from '../../context/mathContext';

export default function Signup() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [userName, setUserName] = useState("")

    const navigate = useNavigate();
    const { userPassword, setUserPassword } = useContext(MathContext);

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
        <div className=" w-full flex flex-col  ml-48 items-center justify-center">
            <div className="mb-16">
                <p className="text-center text-4xl text-orange-600">Welcome to NOEMA</p>
                <h2 className="text-center text-3xl">Signup</h2>
            </div>

            <form onSubmit={handleSubmit} className="w-[35%] grid grid-rows-3 gap-5 mt-0">
                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value) }}
                    required
                    className="border-2 rounded-md w-full hover:border-orange-400 h-10"
                />

                <input
                    type="text"
                    placeholder="Enter user name"
                    value={userName}
                    onChange={(e) => { setUserName(e.target.value) }}
                    required
                    className="border-2 rounded-md w-full hover:border-orange-400 h-10"
                />

                <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setUserPassword(e.target.value) }}
                    required
                    className="border-2 rounded-md w-full hover:border-orange-400 h-10"
                />

                <input
                    type="password"
                    placeholder="Confirm password"
                    value={confirmPassword}
                    onChange={(e) => {
                        setConfirmPassword(e.target.value)
                        setUserPassword(e.target.value)

                    }}
                    required
                    className="border-2 rounded-md w-full hover:border-orange-400 h-10"
                />

                <button type="submit" className="text-xl w-full border-2 rounded-xl bg-orange-700 text-white">Signup</button>
                <Link to="/">
                    <p className="text-center text-orange-500 font-bold"><span className="text-black font-normal">OR</span> Login</p>
                </Link>

            </form>
        </div>
    )
}