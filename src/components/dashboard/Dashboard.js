import { useNavigate, useLocation, Link } from 'react-router-dom';
import MathProvider from "../../context/mathProvider";
// import AiCompanion from "./aiCompanion";
import Arch from '../../assets/arch graphic.png';
import MathGraphic from '../../assets/math graphic.jpeg';
import Noema from '../../assets/noema.png';
import Game from '../../assets/console.jpeg';
import Mind from '../../assets/mind.jpeg';
import MathBrain from '../../assets/math_brain.png';
import Bot from '../../assets/BOT.png';
import { CircleArrowRight } from 'lucide-react';
import React, { useContext, useEffect } from 'react';
import * as motion from 'motion/react-client';

import { useBreadCrumb } from '../../context/breadcrumbs';


export default function Dashboard() {
    const navigate = useNavigate();
    const location = useLocation();

    const { setBreadCrumb } = useBreadCrumb()

    useEffect(() => {
        setBreadCrumb([
            {
                label: 'Home',
                href: '/home'

            }])
    }, [setBreadCrumb])




    const toLevels = (category) => {
        navigate(`/quiz-home/levels/:category`)
    }
    return (
        <MathProvider>
            <motion.div
                className="flex flex-col ml-48 mb-32 w-fit">
                <div className="flex items-center justify-center p-5 bg-orange-100 ">
                    <motion.div
                        className="sm:w-1/2 lg:w-full"

                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                            duration: 0.8,
                            delay: 0.5,
                            ease: [0, 0.71, 0.2, 1.01],

                        }}>
                        <img src={Noema} />

                    </motion.div>

                    <motion.p
                        whileHover={{ scale: 1.05 }}

                        className="text-bold lg:text-3xl text-black font-light mt-24 sm:text-xl">Noema is an innovative mental math application created to help users strengthen their numerical reasoning, sharpen their problem-solving skills, and boost confidence in quick calculations
                    </motion.p>
                </div>




                <div className="flex items-center justify-center p-5 bg-white">
                    <div className="">
                        <motion.p
                            whileHover={{
                                scale: [null, 1.02, 1.02],
                                transition: {
                                    duration: 0.5,
                                    times: [0, 0.6, 1],
                                    ease: ["easeInOut", "easeOut"],
                                },
                            }}
                            transition={{
                                duration: 0.3,
                                ease: "easeOut",
                            }}
                            className="text-bold lg:text-3xl text-black font-light mt-24 sm:text-xl">Engage with quizzes that would improve your math skills
                        </motion.p>
                        <Link to="/quiz-home" className="flex gap-2">
                            <motion.button
                                whileHover={{
                                    scale: [null, 1.2, 1.2],
                                    transition: {
                                        duration: 0.5,
                                        times: [0, 0.6, 1],
                                        ease: ["easeInOut", "easeOut"],
                                    },
                                }}
                                transition={{
                                    duration: 0.3,
                                    ease: "easeOut",
                                }}
                                className="font-mono">Find out more
                            </motion.button>
                            <motion.div
                                animate={{
                                    x: [0, 0, 20, 0]

                                }}
                                transition={{
                                    duration: 1,
                                    ease: "easeInOut",
                                    repeat: Infinity,

                                }}>
                                <CircleArrowRight />
                            </motion.div>

                        </Link>
                    </div>
                    <motion.div
                        className="sm:w-1/2 lg:w-1/3"
                        animate={{
                            y: [0, -20, 20, 0]

                        }}
                        transition={{
                            duration: 1,
                            ease: "easeInOut",
                            repeat: Infinity,

                        }}>
                        <img src={Game} />
                    </motion.div>

                </div>

                <div className="flex items-center justify-center p-5 bg-gray-800">
                    <img src={MathGraphic} className="sm:w-1/2 lg:w-1/3 rounded-full " />
                    <motion.p
                        whileHover={{ scale: 1.005 }}
                        className="text-bold lg:text-3xl text-white font-light mt-24 sm:text-xl">At Noema, our mission is to empower people around the world to unlock their full potential by harnessing the power of their minds and strengthening their mathematical skills for a smarter, more confident life</motion.p>


                </div>

                <div className="flex items-center justify-center p-5 bg-red-800">
                    <div className="">
                        <motion.p
                            whileHover={{
                                scale: [null, 1.02, 1.02],
                                transition: {
                                    duration: 0.5,
                                    times: [0, 0.6, 1],
                                    ease: ["easeInOut", "easeOut"],
                                },
                            }}
                            transition={{
                                duration: 0.3,
                                ease: "easeOut",
                            }}
                            className="text-bold lg:text-3xl text-gray-300 font-light mt-24 sm:text-xl">Utilize Noema AI, a chatbot designed to answer all your mental maths needs and questions. Ask it how to guide you through a tough question and learn whiles having fun
                        </motion.p>
                        <Link to="/math-bot" className="flex gap-2">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.8 }}
                                className="font-mono text-gray-300">Find out more
                            </motion.button>
                            <motion.div
                                animate={{
                                    x: [0, 0, 20, 0]

                                }}
                                transition={{
                                    duration: 1,
                                    ease: "easeInOut",
                                    repeat: Infinity,

                                }}>
                                <CircleArrowRight className="text-gray-300" />
                            </motion.div>

                        </Link>
                    </div>
                    <motion.div className="sm:w-1/2 lg:w-1/3"
                        animate={{
                            x: [0, -20, 20, 0]

                        }}
                        transition={{
                            duration: 2,
                            ease: "easeInOut",
                            repeat: Infinity,

                        }}>
                        <img src={Bot} />

                    </motion.div>

                </div>
            </motion.div>
        </MathProvider >
    );
}