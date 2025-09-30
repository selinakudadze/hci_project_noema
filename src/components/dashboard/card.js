import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faPlus,faMinus,faDivide,faXmark} from '@fortawesome/free-solid-svg-icons'

export default function Card({imageurl,topic,level,color}){
    const iconToImage=
        {
            "Add":faPlus,
            "Mult":faXmark,
            "Div":faDivide,
            "Minus":faMinus
        }
    
    return(
        <div className="p-2 w-52 rounded-md bg-cover bg-right-top" style={{backgroundImage:"url('/mathBg.png')"}} >
            <div>
                <FontAwesomeIcon icon={iconToImage[imageurl]}  size="2xl" style={{color:color}} className="w-full text-9xl  rounded-lg" alt={`MATH CARD-${topic}`}/>
            </div>
            <div className="grid gap-2 bg-amber-50 bg-blend-luminosity rounded-md w-full">
                <h2 className="text-lg font-serif text-center text-zinc-950">Topic : {topic}</h2>
                <span className="text-lg font-serif text-center text-zinc-950">Level : {level}</span>
            </div>
            
        </div>
    )
}