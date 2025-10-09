import Question from "./question";
import Answer from "./answer";
import MathProvider from '../../context/mathProvider';
import React, { useState, useContext, useEffect } from 'react';
import { MathContext } from '../../context/mathContext';



export default function QuizCard({ currentQuestion, level }) {
    const options = currentQuestion?.others || []

    const { score, setScore, setTotalScore, totalScore } = useContext(MathContext);
    const [hasAnswered, setHasAnswered] = useState(false);
    const [selectedAnswer, setSelectedAnswer] = useState(null)
    useEffect(() => {
        setSelectedAnswer(null)
    }, [currentQuestion]);




    //remember to make a post request to update the score and streak
    const handleAnswer = (other) => {

        setSelectedAnswer(other);
        setHasAnswered(true)


        if (other === currentQuestion?.answer) {
            setScore(score => score + currentQuestion.points)
            console.log("this is the score ", score)
        }
        // setTotalScore(totalscore => totalscore + currentQuestion.points)
        // console.log("the points are:", currentQuestion.points, totalScore)
        // console.log("this is the score ", score)
    }


    // "question": "(3+7)÷(2×5)=?",
    //   "level": "Hard",
    //   "answer": 1,
    //   "others": [
    //     10,
    //     2,
    //     0
    //   ],
    //   "points": 30,
    return (
        <MathProvider>
            <div className=" mt-10 p-2 w-full rounded-md bg-cover bg-right-top left-48 ">
                <Question question={currentQuestion?.question || ''} />
                {/* answers:iterate through a list of answers*/}

                {options.map((other, key) => {
                    console.log(score);

                    return (
                        // onClick={hasAnswered ? undefined : () => { handleAnswer(other) }}
                        <div onClick={() => { handleAnswer(other) }}>
                            <Answer answer={other} hasanswered={hasAnswered} selected={selectedAnswer === other} />
                        </div>
                    )


                })}
                {/* <Answer />
                    <Answer /> */}


            </div>
        </MathProvider>
    )
}