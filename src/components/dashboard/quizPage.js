import Quiz from './quiz';
import Timer from './timer';
import QuestionNumber from './questionNumber';
import MyProgressBar from './progressBar';
import NextQuestionButton from './nextQuestionButton';
import QuestionWelcome from './WelcomeQuestion';
import CategoryCard from './categoryCard';
import RecentQuestion from './recentQuestions';
import QuizPageContent from './quizPageHome';
import { useParams, useNavigate } from 'react-router-dom';
import MathProvider from '../../context/mathProvider';
import React, { useContext, useState, useEffect } from 'react';
import { MathContext } from '../../context/mathContext';
import TimesUpModal from './timesUpModal';
import { useBreadCrumb } from '../../context/breadcrumbs';


export default function QuizPage() {
    const { category, level } = useParams();

    const { setBreadCrumb } = useBreadCrumb()
    useEffect(() => {
        setBreadCrumb([
            {
                label: 'Quiz-home',
                href: '/quiz-home'
            },
            {
                label: 'Levels',
                href: ''
            },
            {
                label: category,
                href: '/quiz-home'
            },
            {
                label: level.charAt(0).toLocaleUpperCase() + level.slice(1),
                href: ''
            }
        ])

    }, [setBreadCrumb, category, level])




    const { addition, multiplication, subtraction, division, mixture, fractions, score, setScore, questionNumber, setQuestionNumber, remTime, accomplishmentPaths, setTotalScore, totalScore } = useContext(MathContext);
    const [questionsBank, setQuestionsBank] = useState([]);
    const [filteredQuestions, setFilteredQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [currentQuestion, setCurrentQuestion] = useState({});

    const navigate = useNavigate();

    useEffect(() => {
        setTotalScore(0)
        setScore(0)
        setQuestionNumber(0)
    }, [setTotalScore, setScore, setQuestionNumber])


    const updateScore = (points) => {
        setScore(score => score + points)
        return score;
    }

    useEffect(() => {
        let selectedQuestion = [];
        const questions_level = level?.toLowerCase();

        switch (category?.toLowerCase()) {
            case 'addition':
                selectedQuestion = addition;
                break;
            case 'multiplication':
                selectedQuestion = multiplication;
                break;
            case 'division':
                selectedQuestion = division;
                break;
            case 'subtraction':
                selectedQuestion = subtraction;
                break;
            case 'mixture':
                selectedQuestion = mixture;
                break;
            case 'fractions':
                selectedQuestion = fractions;
                break;


        }

        setQuestionsBank(selectedQuestion)



        const filteredQuestions = selectedQuestion.filter(obj => {
            return obj?.level?.toLowerCase() === questions_level;
        })
        setFilteredQuestions(filteredQuestions);
        const totalQuestionsPoints = filteredQuestions.reduce((sum, obj) => {
            return sum += obj?.points
        }, 0)
        setTotalScore(totalQuestionsPoints)
        console.log("this is the total poinst list", totalQuestionsPoints)


    }, [category, level, addition, multiplication, subtraction, division, mixture, setTotalScore])


    useEffect(() => {
        if (filteredQuestions.length > 0 && currentQuestionIndex < filteredQuestions.length) {
            setCurrentQuestion(filteredQuestions[currentQuestionIndex])
        }
    }, [filteredQuestions, currentQuestionIndex])

    const handleNextQuestion = () => {
        if (currentQuestionIndex < filteredQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setQuestionNumber(currentQuestionIndex + 1);
            // updateScore(points);
        }
        else if ((filteredQuestions.length === currentQuestionIndex + 1) && (score >= Math.floor(totalScore / 2))) {
            navigate('/celebrate')
        } else {
            navigate('/failure')
        }

    }

    return (

        <div className="w-full flex justify-center">
            {remTime && <TimesUpModal
            >
            </TimesUpModal>}

            <div className="ml-48 w-fit mb-32 flex flex-col items-center justify-center">

                <p className="font-bold text-4xl flex items-center justify-center mt-20">{category}:  <span className="text-orange-600 pl-3"> {level.toUpperCase()}</span></p>
                <div className=" flex items-center gap-40 w-full mb-6 mt-6">
                    <QuestionNumber questionNum={questionNumber} totalQuestions={filteredQuestions.length} />
                    <Timer />
                </div>
                <MyProgressBar questionNum={questionNumber} totalQuestions={filteredQuestions.length} />

                <Quiz currentQuestion={currentQuestion} />
                <div onClick={() => handleNextQuestion()}>
                    <NextQuestionButton />
                </div>

                {/* <QuizPageHome />
                <QuizPageContent /> */}


            </div>
        </div>





    )
}