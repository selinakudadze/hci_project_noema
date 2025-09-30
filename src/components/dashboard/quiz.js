import Question from "./question";
import Answer from "./answer";
import MathProvider from '../../context/mathProvider';
import React, { useState } from 'react';


export default function QuizCard({ currentQuestion }) {
    const options = currentQuestion?.others || []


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
                <div>
                    {options.map((other, key) => {
                        <Answer answer={other} />

                    })}
                    {/* <Answer />
                    <Answer /> */}
                </div>

            </div>
        </MathProvider>
    )
}