export default function Question({ question }) {
    return (
        <div className="rounded-md bg-[url('./assets/bg_math.png')] bg-orange-600  bg-[length:15%]  bg-no-repeat bg-right-bottom bg-opacity-10 border-2 border-orange-400 border-opacity-40 p-5 w-full">
            <span className="font-bold">Question:</span>
            {/* question goes here */}

            <p className="text-neutral-950 text-2xl font-bold ">{question}
            </p>

        </div>
    )
}
