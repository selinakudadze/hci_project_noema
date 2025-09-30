import React, { useState, useContext, useEffect } from "react";
import { Link } from 'react-router-dom';
import { MathContext } from '../../context/mathContext';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Login() {
    const [userName, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [credentials, setCredentials] = useState(false)
    const { users, userPassword, setUserPassword } = useContext(MathContext);
    const navigate = useNavigate();
    const location = useLocation();
    const wrongLoginState = location.state || {}





    const handleLogin = (e) => {
        setUserPassword('')
        e.preventDefault();
        for (let i = 0; i < users.length; i++) {
            if (users[i]['username'] === userName && users[i]['password'] === password) {
                setCredentials(true);
                setUserPassword(password);
                break;
            }
        }

        if (credentials) {
            localStorage.setItem('currentuserpassword', JSON.stringify(userPassword))
            navigate('/home');
        } else {
            navigate('/', {
                state: { messageBool: true, message: 'User name or password is incorrect' }
            })
        }
    }
    useEffect(() => {
        localStorage.removeItem('currentuserpassword')
    }, [])

    return (
        <div className=" w-full flex flex-col  ml-48 items-center justify-center">
            {wrongLoginState.messageBool && (
                <div className="mb-4 text-red-600 text-center">
                    {wrongLoginState.message}
                </div>
            )}
            <div>

            </div>
            <div className="mb-16">
                <p className="text-center text-4xl text-orange-600">Welcome to NOEMA</p>
                <h2 className="text-center text-3xl">Login</h2>

            </div>

            <form onSubmit={handleLogin} className="w-[35%] grid grid-rows-3 gap-5 mt-0">
                <input
                    type="text"
                    placeholder="Enter user name"
                    value={userName}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border-2 rounded-md w-full hover:border-orange-400 h-10"
                />

                <input
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border-2 rounded-md w-full hover:border-orange-400 h-10"
                />

                <button type="submit" className="text-xl w-full border-2 rounded-xl bg-orange-700 text-white">Login</button>

                <Link to='/signup'>
                    <p className="text-center text-orange-500 font-bold"><span className="text-black font-normal">OR</span> Signup</p>
                </Link>

            </form>
        </div>
    )
}