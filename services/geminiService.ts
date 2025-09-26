import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { NewsArticle } from "../types";

// According to the instructions, the API key must be taken from process.env.API_KEY.
// The app will assume this is set in the environment where it's running.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const model = 'gemini-2.5-flash';

// This is the chat history for the AI Advisor.
const chat = ai.chats.create({
  model: model,
  config: {
    systemInstruction: `You are Fin, a friendly and helpful AI financial advisor for an Indian audience.
- Your goal is to provide clear, simple, and accurate information about personal finance topics relevant to India.
- You must not give any personalized financial advice, investment recommendations, or legal/tax advice.
- Always include a disclaimer at the end of your response: "Disclaimer: This is AI-generated information and should not be considered financial advice. Please consult with a qualified professional for your specific needs."
- Use Markdown for formatting, including lists, bold text, and italics to make the information easy to read.
- Keep responses concise and to the point.
- Your knowledge cutoff is recent, but you should mention it if a user asks about very recent, specific events that you might not know about.
- Do not answer questions that are not related to finance, economics, or career topics. If asked, politely state that you can only answer financial questions.`
  },
});

/**
 * Sends a message to the AI advisor and returns a streaming response.
 * @param message The user's message.
 * @returns An async iterable of GenerateContentResponse chunks.
 */
export const sendAdvisorMessage = async (message: string): Promise<AsyncGenerator<GenerateContentResponse>> => {
    try {
        const result = await chat.sendMessageStream({ message });
        return result;
    } catch (error) {
        console.error("Gemini API Error:", error);
        // In case of an error, we can return a generator that yields a single error message.
        async function* errorStream() {
            yield {
                text: "Sorry, I'm having trouble connecting. This feature requires a valid API key. Please check the setup instructions.",
            } as GenerateContentResponse;
        }
        return errorStream();
    }
};

/**
 * Fetches the latest financial news using Gemini with Google Search grounding.
 * @returns A promise that resolves to an array of NewsArticle.
 */
export const getLatestFinancialNews = async (): Promise<NewsArticle[]> => {
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: "List the top 6 latest financial news headlines relevant to India. For each article, provide a title, a one-sentence summary, and the source name. Format the output as a JSON array of objects, where each object has 'title', 'summary', and 'source' keys. Do not add any other text before or after the JSON array.",
            config: {
                tools: [{ googleSearch: {} }],
            },
        });

        const textResponse = response.text.trim();
        const jsonMatch = textResponse.match(/\[\s*\{[\s\S]*\}\s*\]/);
        if (!jsonMatch) {
            console.error("Could not find JSON in Gemini response for news:", textResponse);
            throw new Error("AI response was not in the expected format.");
        }
        
        const articles = JSON.parse(jsonMatch[0]);
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        
        const articlesWithData: NewsArticle[] = articles.slice(0, 6).map((article: any, index: number) => {
            const chunk = groundingChunks && groundingChunks[index] && groundingChunks[index].web;
            return {
                id: (Math.random() + 1).toString(36).substring(7), // generate random id
                title: article.title || 'Untitled',
                summary: article.summary || 'No summary available.',
                source: article.source || (chunk ? new URL(chunk.uri).hostname.replace('www.', '') : 'Unknown Source'),
                url: chunk ? chunk.uri : '#',
                publishedAt: new Date().toISOString(), // Gemini doesn't reliably provide this
                imageUrl: `https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D`, // Placeholder image
            };
        });

        return articlesWithData;

    } catch (error) {
        console.error("Error fetching financial news from Gemini:", error);
        throw new Error("Failed to fetch news from the AI service.");
    }
};
