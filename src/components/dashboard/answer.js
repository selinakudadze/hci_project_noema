export default function Answer({ answer, hasanswered, selected }) {
    const baseStyle = 'p-5 m-2 ml-0 rounded-md mt-5 w-full transition-all duration-200 cursor-pointer'

    let answeredStyle = "bg-orange-100  hover:bg-orange-200"

    if (selected) {
        answeredStyle = "bg-gradient-to-r from-orange-400 to-orange-500 text-white "
    } else {
        answeredStyle = "bg-orange-100 hover:bg-orange-200"
    }
    return (
        <div className={`${baseStyle} ${answeredStyle}`} >
            {/*  hover:border-2 hover:border-orange-300 hover:bg-orange-50 */}
            <div className="flex items-center justify-between ">

                <p>{answer}</p>

            </div>
        </div>
    )
}