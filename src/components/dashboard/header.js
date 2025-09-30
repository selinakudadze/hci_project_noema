import { FireIcon } from "@heroicons/react/24/solid";
import { useContext } from 'react';
import { MathContext } from '../../context/mathContext';

export default function Header() {
    const { users, userPassword } = useContext(MathContext);
    const streak = () => {
        for (let i = 0; i < users.length; i++) {
            if (users[i]["password"] === userPassword) {
                return users[i]['streak']
            }
        }
    }
    return (
        <div className="flex fixed top-0 h-screen gap-50">
            <div className="fixed left-48 p-5">
                <span className="font-medium">Router location</span>
            </div>
            <div className="flex justify-center fixed right-0  gap-1 p-5 ">
                <FireIcon className="h-8 w-8" />
                <span className="font-medium p-1">{streak()}</span>

            </div>

        </div>

    )
}