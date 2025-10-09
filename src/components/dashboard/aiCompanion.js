import { useState } from "react";
import Groq from "groq-sdk";

const groq = new Groq({
    apiKey: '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',
    dangerouslyAllowBrowser: true,
});

export async function getGroqChatCompletion(messages) {
    const chatCompletion = await groq.chat.completions.create({
        messages,
        model: "llama-3.1-8b-instant"
    });
    return chatCompletion.choices[0]?.message?.content || "No response";
}