import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faDivide, faXmark } from '@fortawesome/free-solid-svg-icons'

export default function Card({ imageurl, color }) {
    const iconToImage =
    {
        "Add": faPlus,
        "Mult": faXmark,
        "Div": faDivide,
        "Minus": faMinus
    }

    return (
        <div className="p-2 w-full rounded-md bg-cover bg-right-top bg-orange-100" style={{ backgroundImage: "url('/mathBg.png')" }} >
            <div>
                {/* <FontAwesomeIcon icon={iconToImage[imageurl]} style={{ color: color }} className="w-full sm:text-md sm:h-32  rounded-lg" alt={`MATH CARD`} /> */}
            </div>


        </div>
    )
}