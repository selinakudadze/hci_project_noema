import Sorry from '../../assets/sad.png';
import { useNavigate } from 'react-router-dom';
import { MathContext } from '../../context/mathContext';
import { useContext } from 'react';
import { useBreadCrumb } from '../../context/breadcrumbs';
import { useEffect } from 'react';
import { motion } from 'framer-motion'

export default function FailureMessage() {
    const navigate = useNavigate();
    const { score, totalScore } = useContext(MathContext)

    const { setBreadCrumb } = useBreadCrumb();
    useEffect(() => {
        setBreadCrumb([
            // {
            //     label: 'Quiz-home',
            //     href: '/quiz-home'
            // },
            // {
            //     label: 'Levels',
            //     href: ''
            // },
            {
                label: "Failed",
                href: ''
            }
        ])
    }, [setBreadCrumb])


    return (
        // bg-[url('./assets/celebrate.png')]
        <div className="w-full  flex justify-center items-center ml-40 mb-32">

            <div className="grid gap-5 ">
                <div className="text-center">
                    <img src={Sorry} alt="Cogratulations" className="w-40  inline-block" />
                </div>


                <span className="text-center text-lg text-slate-700 font-medium">You Scored</span>
                <p className="text-center text-5xl  font-medium"><span className="text-red-600">{score}</span><span className="text-2xl pl-2 pr-2">out of</span>{totalScore}</p>

                <p className="text-center text-4xl text-blue-800 font-medium">
                    Better Luck next time!!
                </p>
                <span className="text-center text-base text-slate-700 font-medium">Looks like you need to put in more work. Believe in yourself!!</span>
                <div>
                    <motion.div className="flex justify-center hover:text-blue-600 text-lg"
                        whileHover={{ scale: 1.5 }}
                        onClick={() => {

                            navigate('/quiz-home')
                        }}><span className="text-center">Take another quiz?</span>
                    </motion.div>
                    <div className="flex justify-center text-md">OR</div>
                    <motion.div className="flex justify-center hover:text-blue-600 text-lg"
                        whileHover={{ scale: 1.5 }}
                        onClick={() => {

                            navigate('/home')
                        }}>Navigate to home
                    </motion.div>
                </div>
            </div>

        </div>
    )
}

