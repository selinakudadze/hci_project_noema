import Noema from "../../assets/noema.png";


export default function Footer(){
    return(
        <div className="fixed flex bottom-0 right-0 left-48 bg-opacity-25 bg-orange-200  bg-contain " >
            <div className="grid grid-cols-2 gap-48  backdrop-blur-sm w-full">
                <img src={Noema} className="w-24 h-auto" alt="Noema logo"/>
                <span className="text-center  fixed p-8 right-0 text-lg font-light">PROJECT NOEMA @2025</span>
            </div>
            

        </div>
    )
}

// bg-[url('./assets/footer_maths.png')]