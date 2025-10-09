import Congrats from '../../assets/congrats.png';
import Confetti from "react-confetti";
import { useNavigate } from 'react-router-dom';
import { useContext, useEffect } from 'react';
import { MathContext } from '../../context/mathContext';
import { useBreadCrumb } from '../../context/breadcrumbs';
import { motion } from 'framer-motion'

export default function Congratulations() {
    const navigate = useNavigate();
    const { score, totalScore } = useContext(MathContext);

    const { setBreadCrumb } = useBreadCrumb();
    useEffect(() => {
        setBreadCrumb([
            //  {
            //     label: 'Quiz-home',
            //     href: '/quiz-home'
            // },
            // {
            //     label: 'Levels',
            //     href: ''
            // },
            // {
            //     label: category,
            //     href: '/quiz-home'
            // },
            {
                label: 'Congratulations',
                href: ''
            }
        ])
    }, [setBreadCrumb])

    return (
        // bg-[url('./assets/celebrate.png')]
        <div className="w-full  flex justify-center items-center ml-40">

            <div className="grid gap-5 mb-20 ">
                <div className="text-center">
                    <Confetti numberOfPieces={100} recycle={true} />
                    <img src={Congrats} alt="Cogratulations" className="w-40 h-40 inline-block" />
                </div>


                <span className="text-center text-lg text-slate-700 font-medium">You Scored:</span>
                <p className="text-center text-5xl text-orange-600 font-medium">{score}<span> out of </span> {totalScore}</p>

                <p className="text-center text-4xl text-orange-500 font-medium">
                    Congratulations!!!
                </p>
                <span className="text-center text-base text-slate-700 font-medium">Keep the good work up. You can do this!</span>
                <div className="p-10">
                    <motion.div className="flex justify-center hover:text-orange-600 text-lg"
                        whileHover={{ scale: 1.5 }}
                        onClick={() => {

                            navigate('/quiz-home')
                        }}><span className="text-center">Take another quiz?</span>
                    </motion.div>
                    <div className="flex justify-center text-md">OR</div>
                    <motion.div className="flex justify-center hover:text-orange-600 text-lg"
                        whileHover={{ scale: 1.5 }}
                        onClick={() => {

                            navigate('/home')
                        }}>Navigate to home
                    </motion.div>
                </div>
            </div>



        </div >
    )
}

