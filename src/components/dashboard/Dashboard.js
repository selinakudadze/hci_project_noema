
// import Navigation from "./navigation";
// import Header from "./header";
// import Add from "../../assets/addition.jpeg";
// import Mult from "../../assets/multiplication.jpeg";
// import Div from "../../assets/division.jpeg";
// import Minus from "../../assets/subtraction.jpeg";
import FailureMessage from "./apologyMessage";
import Card from "./card";
import Congratulations from "./congratulationsMessage";
import Levels from "./levels";
import QuizPage from "./quizPage";
// import Footer from "./footer";
import QuizCard from './quiz';
import QuizPageContent from "./quizPageHome";
import { useNavigate, useLocation } from 'react-router-dom';
import MathProvider from "../../context/mathProvider";


export default function Dashboard() {
    const navigate = useNavigate();
    const location = useLocation();
    // const userState = location.state || {};

    const toLevels = (category) => {
        navigate(`/quiz-home/levels/:category`)
    }

    const cardComponent = [
        {
            imageurl: "Add",
            topic: "Addition",
            level: "Easy-Hard",
            color: "#ef1f10"
        },
        {
            imageurl: "Mult",
            topic: "Multiplication",
            level: "Easy-Hard",
            color: "#31ce47",

        },
        {
            imageurl: "Minus",
            topic: "Subtraction",
            level: "Easy-Hard",
            color: "#f7ed08",
        },
        {
            imageurl: "Div",
            topic: "Division",
            level: "Easy-Hard",
            color: "#f9067f"
        }
    ]

    return (
        <MathProvider>
            <div className="flex">


                <div className="grid grid-cols-2 gap-x-32 gap-y-5 p-6 left-1/3 mt-20" >
                    {cardComponent.map((cardCom, index) => (
                        <div key={index} className="w-20 h-25 ml-10" onClick={() => { toLevels(cardCom.topic) }}>
                            <Card key={index} {...cardCom} />
                        </div>
                    ))}
                </div>
                {/* <FailureMessage /> */}
                {/* 
                <Congratulations /> */}




            </div>
        </MathProvider>
    );
}