import Sorry from '../../assets/sad.png';

export default function FailureMessage(){
    return(
        // bg-[url('./assets/celebrate.png')]
        <div className="w-full  flex justify-center items-center ml-40">
            
            <div className="grid gap-5 ">
                <div className="text-center">
                    <img src={Sorry} alt="Cogratulations" className="w-40  inline-block"/>
                </div>
                

                <span className="text-center text-lg text-slate-700 font-medium">You Scored</span>
                <p className="text-center text-5xl  font-medium"><span className="text-red-600">1</span>/20</p>

                <p className="text-center text-4xl text-blue-800 font-medium">
                    Better Luck next time!!
                </p>
                <span className="text-center text-base text-slate-700 font-medium">Looks like you need to put in more work. Believe in yourself!!</span>
            </div>

        </div>
    )
}

