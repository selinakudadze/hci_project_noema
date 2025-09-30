import { CountdownCircleTimer } from "react-countdown-circle-timer";

export default function Timer() {

    function convertTime(time) {
        const hours = Math.floor(time / 3600);
        const minutes = Math.floor((time % 3600) / 60);//remainder of the seconds converted to minutes
        const seconds = time % 60;

        return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(0, "0")}`;

    }

    return (
        <div className=" mt-10 ml-5">
            <CountdownCircleTimer
                isPlaying
                duration={100}
                colors={["#ed8936", "#F7B801", "#A30000", "#A30000"]}
                colorsTime={[100, 80, 50, 10]}
                size={100}

            >
                {({ remainingTime }) =>
                    <span>{convertTime(remainingTime)}</span>}

            </CountdownCircleTimer>
        </div>

    )
}