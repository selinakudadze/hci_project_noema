import Congrats from '../../assets/congrats.png';
import Confetti from "react-confetti";

export default function Congratulations(){
    return(
        // bg-[url('./assets/celebrate.png')]
        <div className="w-full  flex justify-center items-center ml-40">
            
            <div className="grid gap-5 ">
                <div className="text-center">
                    <Confetti numberOfPieces={100} recycle={true}/>
                    <img src={Congrats} alt="Cogratulations" className="w-40 h-40 inline-block"/>
                </div>
                

                <span className="text-center text-lg text-slate-700 font-medium">You Scored</span>
                <p className="text-center text-5xl text-orange-600 font-medium">18/20</p>

                <p className="text-center text-4xl text-orange-500 font-medium">
                    Congratulations!!!
                </p>
                <span className="text-center text-base text-slate-700 font-medium">Keep the good work up. You can do this!</span>
            </div>

        </div>
    )
}

