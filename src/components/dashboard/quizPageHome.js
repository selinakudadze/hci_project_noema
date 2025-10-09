import QuestionWelcome from './WelcomeQuestion';
import CategoryCard from './categoryCard';
import { useNavigate } from 'react-router-dom';
import RecentQuestion from './recentQuestions';
import MathProvider from '../../context/mathProvider';
import React, { useContext, useEffect, useState } from 'react';
import { MathContext } from '../../context/mathContext';
import AdditionImage from '../../assets/addition.png';
import MultiplicationImage from '../../assets/multiplication.png';
import SubtractionImage from '../../assets/subtraction.png';
import FractionImage from '../../assets/percentage.png';
import AllSymbols from '../../assets/all_symbols.png';
import DivisionImage from '../../assets/division.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faXmark, faDivide, faPercent, faCalculator } from '@fortawesome/free-solid-svg-icons'
import * as motion from "motion/react-client";
import { useBreadCrumb } from '../../context/breadcrumbs';
import { AnimatePresence } from 'framer-motion';
import GirlWithMaths from '../../assets/math.svg';


export default function QuizPageContent() {
    const [isVisible, setIsvisible] = useState(null);

    const { setBreadCrumb } = useBreadCrumb();
    useEffect(() => {
        setBreadCrumb([
            {
                label: 'Quiz-Home',
                href: '/quiz-home'
            }
        ])
    }, [setBreadCrumb])

    const navigate = useNavigate();
    const toLevel = (category) => {
        navigate(`/quiz-home/levels/${category}`);
    }

    const { score, userPassword, setUserPassword, setScore } = useContext(MathContext);

    const categories = [
        {
            category: "Addition",
            icon: faPlus,
            color: 'text-orange-500',
            opacityColor: 'bg-orange-200/30',
            quote: 'Get better at addtion with these quick drills'
        },
        {
            category: "Multiplication",
            icon: faXmark,
            color: 'text-green-600',
            opacityColor: 'bg-green-200/30',
            quote: 'Multipliaction drills to help you evolve'
        },
        {
            category: "Subtraction",
            icon: faMinus,
            color: 'text-purple-700',
            opacityColor: 'bg-purple-200/30',
            quote: 'Learn the basics of subtraction here'
        },
        {
            category: "Division",
            icon: faDivide,
            color: ' text-pink-700',
            opacityColor: 'bg-pink-200/30',
            quote: 'Divide through these questions to victory'
        },
        {
            category: 'Fractions',
            icon: faPercent,
            color: 'text-blue-700',
            opacityColor: 'bg-blue-200/30',
            quote: 'Frations do not stand a chance against you, just give it a try'
        },
        {
            category: 'Mixture',
            icon: faCalculator,
            color: 'text-yellow-700',
            opacityColor: 'bg-yellow-200/30',
            quote: 'A great mixture of addition, multiplication, subtraction, division and fractions'
        },



    ]

    return (
        <MathProvider>
            <div className="ml-48 w-[70%] px-6  pl-14 mb-32">

                <QuestionWelcome />
                <div className="flex flex-col gap-20 items-center justify-center mt-10">
                    <img src={GirlWithMaths} className="w-1/4" />
                    <div className="flex flex-col items-center">
                        <p className="text-2xl">Today's total score:</p>
                        <span className="font-bold text-3xl">{score}</span>
                    </div>

                </div>
                <p className="font-bold text-7xl text-orange-600 mt-7 text-center">Categories</p>
                <div className="w-full h-2 rounded-3xl flex items-center justify-center mt-5 ">
                    <div className="w-[50%] h-full bg-gradient-to-r from-orange-500 to-orange-200 rounded-lg hover:bg-orange-800"></div>
                </div>
                <p className="p-5 font-thin text-xl text-center">From Addition to division and a mixture of everything inbetween, we have a variety of questions to hep you improve your mental maths skills</p>
                <div className="mt-10  lg:grid lg:grid-cols-3 sm: flex sm:flex-col p-r-10 gap-20 cursor-pointer">
                    {categories.map((cat, index) => {
                        return (
                            <motion.div
                                onClick={() => { toLevel(cat.category) }}
                                onMouseEnter={() => setIsvisible(index)}
                                onMouseLeave={() => setIsvisible(null)}
                                className="relative w-full sm:flex sm:justify-center block">

                                <FontAwesomeIcon
                                    icon={cat.icon}
                                    className={`text-9xl ${cat.color}`} />
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: isVisible === index ? 1 : 0, y: isVisible === index ? 0 : 10 }}
                                    transition={{ duration: 0.3 }}
                                    className={`absolute inset-0 flex justify-center flex-col items-center ${cat.opacityColor} rounded-lg gap-2`}
                                >
                                    <span className="font-bold">{cat.category}</span>
                                    <p className="pl-10 pr-10 font-light w-full text-center">{cat.quote}</p>
                                </motion.div>
                            </motion.div>
                        )
                    })}

                </div>
            </div>
        </MathProvider >
    )
}