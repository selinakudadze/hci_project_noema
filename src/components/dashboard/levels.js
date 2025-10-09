import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useBreadCrumb } from '../../context/breadcrumbs';
import * as motion from 'motion/react-client';
import { CircleArrowRight } from 'lucide-react'

export default function Levels() {
    const { category } = useParams();

    const { setBreadCrumb } = useBreadCrumb();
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
            }
        ])
    }, [setBreadCrumb, category])



    const navigate = useNavigate();

    const toQuestions = (level) => {
        navigate(`/quiz-home/${category}/${level}`)
    }
    return (
        <div className="mb-10 mt-20 ml-40 flex flex-col items-center justify-center ">
            <p className="text-5xl text-center text-black font-bold">Select a level : <span className="text-orange-600">{category}</span></p>

            <div>

                <div className="grid grid-rows-3 gap-5 p-10">

                    <div className="w-1/2 items-center mx-auto bg-lime-200 grid grid-rows-3 gap-5 rounded-2xl cursor-pointer" onClick={() => { toQuestions('easy') }}>
                        <p className="font-bold text-5xl text-center text-orange-600">EASY</p>
                        <motion.p
                            animate={{
                                x: [0, -20, 20, 0]

                            }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                repeat: Infinity,

                            }}
                            className="text-9xl text-center">🤗</motion.p>
                        <p className="font-bold text-3xl text-center text-black-600 p-5">These questions will give you a smooth start to your mental maths journey</p>
                        <motion.div
                            animate={{
                                x: [0, 0, 20, 0]

                            }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                repeat: Infinity,

                            }}
                            className="flex items-center justify-center">
                            <CircleArrowRight className="size-20" />
                        </motion.div>
                    </div>

                    <div className="w-1/2 items-center mx-auto bg-yellow-300 grid grid-rows-3 gap-5 rounded-2xl cursor-pointer" onClick={() => { toQuestions('medium') }}>
                        <p className="font-bold text-5xl text-center text-orange-600">Medium</p>
                        <motion.p
                            animate={{
                                y: [0, -20, 20, 0]

                            }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                repeat: Infinity,

                            }} className="text-9xl text-center">🤫
                        </motion.p>
                        <p className="font-bold text-3xl text-center text-black-600 ">Take this a step further?? We got you. These questions will test your understanding a bit more.</p>
                        <motion.div
                            animate={{
                                x: [0, 0, 20, 0]

                            }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                repeat: Infinity,

                            }}
                            className="flex items-center justify-center">
                            <CircleArrowRight className="size-20" />
                        </motion.div>
                    </div>

                    <div className="w-1/2 mx-auto items-center bg-red-500 grid grid-rows-3 gap-5 rounded-2xl cursor-pointer" onClick={() => { toQuestions('hard') }}>
                        <p className="font-bold text-5xl text-center text-black">Difficult</p>
                        <motion.p
                            animate={{
                                x: [0, 20, -20, 0],
                                y: [0, -20, 20, 0]

                            }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                repeat: Infinity,

                            }} className="text-9xl text-center">🤯</motion.p>
                        <p className="font-bold text-3xl text-center text-black-600 p-5">Woahhh, you're the pro. Ready for a challenge? Let's see what you got</p>
                        <motion.div
                            animate={{
                                x: [0, 0, 20, 0]

                            }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                repeat: Infinity,

                            }}
                            className="flex items-center justify-center">
                            <CircleArrowRight className="size-20" />
                        </motion.div>
                    </div>
                </div>

            </div>
        </div >
    )
}