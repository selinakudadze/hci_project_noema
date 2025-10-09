import React, { useState, useEffect } from "react";
import { getGroqChatCompletion } from "./aiCompanion";
import { Bot, UserRoundPen } from "lucide-react";
import { motion, useScroll } from "motion/react";
import { useBreadCrumb } from '../../context/breadcrumbs';


export default function ChatUI() {

    const { setBreadCrumb } = useBreadCrumb();
    useEffect(() => {
        setBreadCrumb([
            {
                label: 'Noema AI',
                href: '/math-bot'
            }
        ])
    }, [setBreadCrumb])


    const [messages, setMessages] = useState([]); // keeps all messages
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMessage = { role: "user", content: input };
        const updatedMessages = [...messages, newMessage];
        setMessages(updatedMessages);
        setInput("");
        setLoading(true);

        // Send all previous messages to Groq for context
        const reply = await getGroqChatCompletion(updatedMessages);
        const botMessage = { role: "assistant", content: reply };

        setMessages([...updatedMessages, botMessage]);
        setLoading(false);
    };

    return (
        <div className="p-4 max-w-[65%] flex flex-col items-center justify-center ml-48 mb-96">

            <h1 className="text-xl font-bold mb-4 text-center">🤖 NOEMA AI</h1>

            <div className="border rounded-md p-3 mb-3 bg-gray-50">
                {messages.map((msg, i) => (

                    <div
                        key={i}
                        className={`my-2 p-2 rounded-md w-fit ${msg.role === "user"
                            ? "bg-orange-500 text-white ml-auto"
                            : "bg-orange-100 text-gray-800 mr-auto"
                            }`}
                    >
                        {msg.role === "assistant" ? <Bot /> : <UserRoundPen className="mt-2" />}

                        {msg.content}
                    </div>
                ))}
                {loading && <p className="text-gray-500 text-sm">Thinking...</p>}
            </div>

            <form onSubmit={handleSubmit} className="flex">

                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 border p-2 rounded-l-md"
                />
                <button
                    type="submit"
                    className="bg-orange-500 text-white px-4 rounded-r-md active:border-orange-300 active:border-0"
                >
                    Send
                </button>
            </form>
        </div>
    );
}
