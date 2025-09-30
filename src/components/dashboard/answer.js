export default function Answer({ other }) {
    return (
        <div className=" bg-gray-200 p-5 m-2 ml-0 rounded-md hover:border-2 hover:border-orange-300 hover:bg-orange-50 mt-5 w-full">
            <div type='checkbox' className="rounded-md bg-orange-200">
            </div>

            <p>{other}</p>
        </div>
    )
}