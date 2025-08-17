import {generateText, stepCountIs, streamText, tool} from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import {z} from "zod";
import {getLocation, getWeather} from "./weather.js";
import * as process from "node:process";

const openai = createOpenAI({
    apiKey: process.env.AI_OPENAI_API_KEY,
    baseURL: process.env.AI_OPENAI_BASE_URL,
});

let weatherTool = tool({
    description: "Get current weather for a location in China",
    inputSchema: z.object({
        latitude: z.number().min(-90).max(90).describe("Latitude of the location"),
        longitude: z.number().min(-180).max(180).describe("Longitude of the location"),
    }),
    execute: async ({latitude, longitude}) => {
        let location = await getLocation({latitude, longitude});
        let weather = await getWeather(location.id);

        return `The current country: ${location.country}, adm1: ${location.adm1}, adm2: ${location.adm2}, the weather is ${weather.windDir} ${weather.text}`;
    }
});

const result = await generateText({
    tools: {
        weather: weatherTool
    },
    model: openai('gpt-4o'),
    system: "You are a helpful weather assistant. When you receive weather information from tools, please provide a natural language response describing the weather.",
    prompt: "What's the Chengde weather? Please tell me about the current weather conditions.",
    stopWhen: stepCountIs(2)
});

console.log('Text', result.text);
