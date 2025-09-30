import Quiz from './quiz';
import Timer from './timer';
import QuestionNumber from './questionNumber';
import MyProgressBar from './progressBar';
import NextQuestionButton from './nextQuestionButton';
import QuestionWelcome from './WelcomeQuestion';
import CategoryCard from './categoryCard';
import RecentQuestion from './recentQuestions';
import QuizPageContent from './quizPageHome';
import { useParams } from 'react-router-dom';
import MathProvider from '../../context/mathProvider';
import React, { useContext, useState, useEffect } from 'react';
import { MathContext } from '../../context/mathContext';


export default function QuizPage() {
    const { category, level } = useParams();
    const { addition, multiplication, subtraction, division, mixture, score, userPassword, setUserPassword, setScore } = useContext(MathContext);
    const [questionsBank, setQuestionsBank] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState({});


    const updateScore = (points) => {
        setScore(score => score + points)
        return score;
    }

    useEffect(() => {

        switch (category?.toLowerCase) {
            case 'addition':
                setQuestionsBank(addition)
                break;
            case 'multiplication':
                setQuestionsBank(multiplication)
                break;
            case 'division':
                setQuestionsBank(division)
                break;
            case 'subtraction':
                setQuestionsBank(subtraction)
                break;
            case 'mixture':
                setQuestionsBank(mixture)
                break;

        }

    }, [category, addition, multiplication, subtraction, division, mixture])


    useEffect(() => {
        if (questionsBank.length > 0 && currentQuestionIndex < questionsBank.length) {
            setCurrentQuestion(questionsBank[currentQuestionIndex])
        }
    }, [questionsBank, currentQuestionIndex])

    const handleNextQuestion = (points) => {
        if (currentQuestionIndex < questionsBank.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            updateScore(points);
        }
    }

    return (
        <MathProvider>
            <div className="ml-36 w-[35%] mb-32">
                <p className="font-bold text-4xl flex items-center justify-center mt-20">{category}:  <span className="text-orange-600 pl-3"> {level.toUpperCase()}</span></p>
                <div className=" flex items-center gap-40 w-full mb-6 mt-6">
                    <QuestionNumber />
                    <Timer />
                </div>
                <MyProgressBar />
                <p>{questionsBank['question']}</p>
                <Quiz currentQuestion={currentQuestion} />
                <div onClick={() => handleNextQuestion(currentQuestion.points)}>
                    <NextQuestionButton />
                </div>

                {/* <QuizPageHome />
                <QuizPageContent /> */}


            </div>
        </MathProvider>



    )
}