"use server";

import { sendMessageToGemini as sendToGeminiService } from "@/services/geminiService";

export async function sendMessage(message: string) {
    return await sendToGeminiService(message);
}
