"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { coverLetters } from "@/db/schema";
import OpenAI from "openai";

const client = new OpenAI({
    baseURL: "https://models.inference.ai.azure.com",
    apiKey: process.env.GITHUB_TOKEN,
});

export async function generateLetter(resume: string, jobDescription: string) {
    const { userId } = await auth();

    if (!userId) {
        throw new Error("Unauthorized");
    }

    try {
        const response = await client.chat.completions.create({
            messages: [
                { role: "system", content: "You are an expert career coach. Write a compelling, unique cover letter based on the provided resume and job description. Use professional yet modern language. The output should be in Markdown format." },
                { role: "user", content: `Resume:\n${resume}\n\nJob Description:\n${jobDescription}` },
            ],
            model: "gpt-4o", // GitHub Models usually exposes gpt-4o or specialized models. Using gpt-4o as a high-quality fallback if 'gpt-5' is not literally the endpoint name.
            temperature: 1,
            max_tokens: 4096,
            top_p: 1,
        });

        const generatedText = response.choices[0].message.content || "Failed to generate.";

        // Save to database
        await db.insert(coverLetters).values({
            userId,
            resumeText: resume,
            jobDescription,
            generatedText,
        });

        return generatedText;
    } catch (error) {
        console.error("AI Generation Error:", error);
        throw new Error("Failed to generate cover letter");
    }
}
