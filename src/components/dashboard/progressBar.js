import { useState, useEffect } from "react";


export default function MyProgressBar() {
    // (current/total)
    const progress = Math.round(0.2 * 100);


    return (
        <div className=" w-full bg-orange-200 rounded-full h-2 ">
            <div className="bg-orange-500 h-full rounded-full transition-all duration-500 w-full"
                style={{ width: `${progress}%` }}
            >

            </div>
        </div>
    )
}
