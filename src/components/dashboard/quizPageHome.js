import QuestionWelcome from './WelcomeQuestion';
import CategoryCard from './categoryCard';
import { useNavigate } from 'react-router-dom';
import RecentQuestion from './recentQuestions';
import MathProvider from '../../context/mathProvider';
import React, { useContext } from 'react';
import { MathContext } from '../../context/mathContext';

export default function QuizPageContent() {

    const navigate = useNavigate();

    const toLevel = (category) => {
        navigate(`/quiz-home/levels/${category}`);
    }

    const { score, userPassword, setUserPassword, setScore } = useContext(MathContext);

    return (
        <MathProvider>
            <div className="ml-36 w-fit px-6  pl-14">
                <p>Your current Total Score is:{score}</p>
                <QuestionWelcome />
                <p className="font-bold text-4xl text-orange-600 mt-7">Categories:</p>
                <div className="mt-10 flex flex-row p-r-10 gap-20">
                    <div onClick={() => { toLevel('Addition') }} className="w-full">
                        <CategoryCard imageurl={"Add"} color={'red'} />
                    </div>

                    <div onClick={() => { toLevel('Multiplication') }} className="w-full">
                        <CategoryCard imageurl={'Mult'} color={'orange'} />
                    </div>

                    <div onClick={() => { toLevel('Subtraction') }} className="w-full">
                        <CategoryCard imageurl={'Minus'} color={"purple"} />
                    </div>

                </div>

                <p className=" mt-10 font-bold text-4xl text-orange-600">Recent Drills:</p>
                <div className="mt-10 flex flex-col gap-5 mb-36">
                    <RecentQuestion level='Hard' title="Add" points="100" />
                    <RecentQuestion level='Hard' title="Add" points="100" />
                    <RecentQuestion level='Hard' title="Add" points="100" />
                    <RecentQuestion level='Hard' title="Add" points="100" />

                </div>
            </div>
        </MathProvider>
    )
}