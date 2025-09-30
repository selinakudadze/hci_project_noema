import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faMinus, faDivide, faXmark } from '@fortawesome/free-solid-svg-icons'

export default function RecentQuestion({ level, title, points }) {
    const iconToImage =
    {
        "Add": faPlus,
        "Mult": faXmark,
        "Div": faDivide,
        "Minus": faMinus
    }

    return (
        <div className="flex flex-row justify-between bg-neutral-200 rounded-md gap-20 p-3">
            <div className="flex flex-row gap-10">
                <FontAwesomeIcon icon={iconToImage[title]} className="text-5xl text-orange-300" />
                <div className="">
                    <p className="text-lg font-bold text-orange-700">Category: {title}</p>
                    <p className="text-lg font-bold text-orange-300">Level: {level}</p>
                </div>
            </div>


            <p className="  h-12 text-lg font-bold align-bottom text-orange-700">{points}</p>
        </div>
    )
}