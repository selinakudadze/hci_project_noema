import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MathContext } from '../../context/mathContext';

export default function SelectAvatar() {

    const navigate = useNavigate();
    const location = useLocation();
    const signUpData = location.state || {}
    const { logoutLogic, loginLogic, loggedInUser, setLoggedInUser, avatars } = useContext(MathContext);


    const User = {
        username: '',
        email: '',
        password: '',
        avatar: '',
        streak: 0,
        totalScore: 0
    }

    const [user, setUser] = useState(User);

    const handleSubmit = async (avatarName) => {
        const userProfile = {
            username: signUpData.username,
            email: signUpData.email,
            password: signUpData.password,
            avatar: avatarName,
            streak: 1,
            totalScore: 0
        };
        // setUser(userProfile);
        try {
            const createdUser = await postNewUser(userProfile);
            loginLogic(createdUser)
            navigate('/home')
        } catch (error) {
            console.log("Signup failed: ", error)
        }


    }

    async function postNewUser(userobj) {
        const url = 'http://localhost:3000/users';

        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userobj)
            });
            if (!response.ok) {
                throw new Error(`Response Status: ${response.status}`);
            }

            const result = await response.json();
            return result;

            console.log(result);
        } catch (error) {
            console.log(error.message);
            throw error;
        }
    }
    // postNewUser();



    return (
        <div className="flex flex-col justify-center items-center ml-48 mt-20 gap-20 mb-32">
            <p className="font-bold text-3xl text-orange-700">Select your preferred avatar:</p>
            <div className="" onClick={() => { handleSubmit('robot') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">🤖</p>
                    <span className="text-center text-2xl font-bold">Robot</span>
                </div>
            </div>

            <div className="" onClick={() => { handleSubmit('alien') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">👽</p>
                    <span className="text-center text-2xl font-bold">Alien</span>
                </div>
            </div>
            <div className="" onClick={() => { handleSubmit('grinning-cat') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">😺</p>
                    <span className="text-center text-2xl font-bold">Cat</span>
                </div>
            </div>
            <div className="" onClick={() => { handleSubmit('clown-face') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">🤡</p>
                    <span className="text-center text-2xl font-bold">Clown</span>
                </div>
            </div>

            <div className="" onClick={() => { handleSubmit('ghost') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">👻</p>
                    <span className="text-center text-2xl font-bold">Ghost</span>
                </div>
            </div>
            <div className="" onClick={() => { handleSubmit('boy') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">👦</p>
                    <span className="text-center text-2xl font-bold">Boy</span>
                </div>
            </div>

            <div className="" onClick={() => { handleSubmit('man') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">👨</p>
                    <span className="text-center text-2xl font-bold">Man</span>
                </div>
            </div>

            <div className="" onClick={() => { handleSubmit('old-man') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">👴</p>
                    <span className="text-center text-2xl font-bold">Old Man</span>
                </div>
            </div>

            <div className="" onClick={() => { handleSubmit('girl') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">👧</p>
                    <span className="text-center text-2xl font-bold">Girl</span>
                </div>
            </div>
            <div className="" onClick={() => { handleSubmit('woman') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">👩</p>
                    <span className="text-center text-2xl font-bold">Woman</span>
                </div>
            </div>
            <div className="" onClick={() => { handleSubmit('old-woman') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">👵</p>
                    <span className="text-center text-2xl font-bold">Old Woman</span>
                </div>
            </div>
            <div className="" onClick={() => { handleSubmit('fairy') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">🧚</p>
                    <span className="text-center text-2xl font-bold">Fairy</span>
                </div>
            </div>
            <div className="" onClick={() => { handleSubmit('zombie') }}>
                <div className="flex flex-col gap-5">
                    <p className="text-9xl">🧟</p>
                    <span className="text-center text-2xl font-bold">Zombie</span>
                </div>
            </div>


        </div>
    )
}

