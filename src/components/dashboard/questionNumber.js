export default function QuestionNumber({ questionNum, totalQuestions }) {
    return (
        <div className="mt-10 w-full">
            <h2 className="font-bold text-2xl ">Question</h2>
            <span className="font-bold text-4xl ">
                <span className="text-orange-600">{questionNum + 1}</span>
                /{totalQuestions}
            </span>
        </div>
    )
}