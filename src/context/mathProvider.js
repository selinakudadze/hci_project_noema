import React, { useState, useEffect } from 'react';
import { MathContext } from './mathContext';

export default function MathProvider({ children }) {
    const avatars = {
        'robot': '🤖',
        'alien': '👽',
        'grinning-cat': '😺',
        'boy': '👦',
        'girl': '👧',
        'man': '👨',
        'old-man': '👴',
        'old-woman': '👵',
        'woman': '👩',
        'zombie': '🧟',
        'fairy': '🧚',
        'clown-face': '🤡',
        'ghost': '👻'

    }
    const accomplishmentPaths = {
        "good": 'celebrate',
        "bad": 'failure'
    }


    const [userAvatar, setUserAvatar] = useState('');
    const [score, setScore] = useState(0);
    const [questionNumber, setQuestionNumber] = useState(0);
    const [remTime, setRemTime] = useState(false);
    const [totalScore, setTotalScore] = useState(0);


    const [users, setUsers] = useState([{
        username: "",
        password: "",
        email: "",
        avatar: 0,
        streak: 0,
        totalScore: 0
    }]);

    const [addition, setAddition] = useState([{
        question: "",
        level: "",
        answer: 0,
        others: [],
        points: 0
    }]);

    const [multiplication, setMultiplication] = useState([{
        question: "",
        level: "",
        answer: 0,
        others: [],
        points: 0
    }]);
    const [subtraction, setSubtraction] = useState([{
        question: "",
        level: "",
        answer: 0,
        others: [],
        points: 0
    }]);
    const [division, setDivision] = useState([{
        question: "",
        level: "",
        answer: 0,
        others: [],
        points: 0
    }]);
    const [mixture, setMixture] = useState([{
        question: "",
        level: "",
        answer: 0,
        others: [],
        points: 0

    }])
    const [fractions, setFractions] = useState([{
        question: "",
        level: "",
        answer: 0,
        others: [],
        points: 0

    }])

    const [loggedInUser, setLoggedInUser] = useState({});
    const loginLogic = (currentUser) => {
        localStorage.setItem('currentuser', JSON.stringify(currentUser))
        setLoggedInUser(currentUser);
    }

    const logoutLogic = () => {
        localStorage.removeItem('currentuser');
        setLoggedInUser(null);
    }

    useEffect(() => {
        const storedUser = localStorage.getItem('currentuser');
        if (storedUser) {
            try {
                const userData = JSON.parse(storedUser)
                if (userData) {
                    setLoggedInUser(userData);
                } else {
                    throw new Error('Error parsing user data')
                }
            } catch (error) {
                console.log("Failed to persist login details")
                localStorage.removeItem('currentuser');
                setLoggedInUser(null)
            }

        }
    }, [])

    useEffect(() => {
        async function getAdditionQuestions() {
            const url = 'http://localhost:3000/Addition';
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response Status: ${response.status}`);
                }

                const result = await response.json();
                setAddition(result);
                // console.log(result);
            } catch (error) {
                console.log(error.message);
            }
        }
        getAdditionQuestions();
    }, [])


    useEffect(() => {
        async function getSubtractionQuestions() {
            const url = 'http://localhost:3000/Subtraction';
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response Status: ${response.status}`);
                }

                const result = await response.json();
                setSubtraction(result);
                // console.log(result);
            } catch (error) {
                console.log(error.message);
            }
        }
        getSubtractionQuestions();
    }, [])

    useEffect(() => {
        async function getMultiplicationQuestions() {
            const url = 'http://localhost:3000/Multiplication';
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response Status: ${response.status}`);
                }

                const result = await response.json();
                setMultiplication(result);
                // console.log(result);
            } catch (error) {
                console.log(error.message);
            }
        }
        getMultiplicationQuestions();
    }, [])

    useEffect(() => {
        async function getDivisionQuestions() {
            const url = 'http://localhost:3000/Division';
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response Status: ${response.status}`);
                }

                const result = await response.json();
                setDivision(result);
                // console.log(result);
            } catch (error) {
                console.log(error.message);
            }
        }
        getDivisionQuestions();
    }, [])

    useEffect(() => {
        async function getMixtureQuestions() {
            const url = 'http://localhost:3000/Mixture';
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response Status: ${response.status}`);
                }

                const result = await response.json();
                setMixture(result);
                // console.log(result);
            } catch (error) {
                console.log(error.message);
            }
        }
        getMixtureQuestions();
    }, [])

    useEffect(() => {
        async function getFractionsQuestions() {
            const url = 'http://localhost:3000/Fractions';
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response Status: ${response.status}`);
                }

                const result = await response.json();
                setFractions(result);
                // console.log(result);
            } catch (error) {
                console.log(error.message);
            }
        }
        getFractionsQuestions();
    }, [])

    useEffect(() => {
        async function getUsers() {
            const url = 'http://localhost:3000/users';
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Response Status: ${response.status}`);
                }

                const result = await response.json();
                setUsers(result);
                // setUserEmail(result['email']);//stores the email for further data persistance
                // console.log(result);
            } catch (error) {
                console.log(error.message);
            }
        }
        getUsers();
    }, [])

    const contextValue = {
        addition,
        multiplication,
        subtraction,
        division,
        mixture,
        fractions,
        users,
        loggedInUser,
        userAvatar,
        avatars,
        score,
        questionNumber,
        remTime,
        accomplishmentPaths,
        totalScore,
        setAddition,
        setMultiplication,
        setSubtraction,
        setDivision,
        setMixture,
        setFractions,
        setLoggedInUser,
        setUserAvatar,
        setScore,
        loginLogic,
        logoutLogic,
        setQuestionNumber,
        setRemTime,
        setTotalScore
    }
    return (
        <MathContext.Provider value={contextValue}>
            {children}
        </MathContext.Provider>
    )
}