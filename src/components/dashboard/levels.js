import { useParams, useNavigate } from 'react-router-dom';

export default function Levels() {
    const { category } = useParams();
    const navigate = useNavigate();

    const toQuestions = (level) => {
        navigate(`/quiz-home/${category}/${level}`)
    }
    return (
        <div className="mb-10 mt-20 ml-40 flex flex-col items-center justify-center">
            <p className="text-5xl text-center text-black font-bold">Select a level: <span className="text-orange-600">{category}</span></p>

            <div>

                <div className="grid grid-rows-3 gap-5 p-10">

                    <div className="w-1/2 items-center mx-auto bg-lime-200 grid grid-rows-3 gap-5 rounded-2xl" onClick={() => { toQuestions('easy') }}>
                        <p className="font-bold text-5xl text-center text-orange-600">EASY</p>
                        <p className="text-9xl text-center">🤗</p>
                        <p className="font-bold text-3xl text-center text-black-600 p-5">These questions will give you a smooth start to your mental maths journey</p>
                    </div>

                    <div className="w-1/2 items-center mx-auto bg-yellow-300 grid grid-rows-3 gap-5 rounded-2xl" onClick={() => { toQuestions('medium') }}>
                        <p className="font-bold text-5xl text-center text-orange-600">Medium</p>
                        <p className="text-9xl text-center">🤫</p>
                        <p className="font-bold text-3xl text-center text-black-600 ">Take this a step further?? We got you. These questions will test your understanding a bit more.</p>
                    </div>

                    <div className="w-1/2 mx-auto items-center bg-red-500 grid grid-rows-3 gap-5 rounded-2xl" onClick={() => { toQuestions('hard') }}>
                        <p className="font-bold text-5xl text-center text-black">Difficult</p>
                        <p className="text-9xl text-center">🤯</p>
                        <p className="font-bold text-3xl text-center text-black-600 p-5">Woahhh, you're the pro. Ready for a challenge? Let's see what you got</p>
                    </div>
                </div>

            </div>
        </div>
    )
}