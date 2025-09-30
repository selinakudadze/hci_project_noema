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

    const [userPassword, setUserPassword] = useState('');
    const [userAvatar, setUserAvatar] = useState('');
    const [score, setScore] = useState('');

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

    useEffect(() => {
        const storedUser = localStorage.getItem('currentuserpassword');
        if (storedUser) {
            setUserPassword(JSON.parse(storedUser));
        }
    })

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
                console.log(result);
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
                console.log(result);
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
                console.log(result);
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
                console.log(result);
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
                console.log(result);
            } catch (error) {
                console.log(error.message);
            }
        }
        getMixtureQuestions();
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
                console.log(result);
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
        users,
        userPassword,
        userAvatar,
        avatars,
        score,
        setAddition,
        setMultiplication,
        setSubtraction,
        setDivision,
        setMixture,
        setUserPassword,
        setUserAvatar,
        setScore
    }
    return (
        <MathContext.Provider value={contextValue}>
            {children}
        </MathContext.Provider>
    )
}