import {McpServer} from "@modelcontextprotocol/sdk/server/mcp.js";
import {StdioServerTransport} from "@modelcontextprotocol/sdk/server/stdio.js";
import {z} from "zod";
import {getLocation, getWeather} from "./weather.js";

const server = new McpServer({
    name: "weather",
    version: "1.0.0",
    capabilities: {
        resources: {},
        tools: {},
    },
});

server.tool(
    "get_weather",
    "Get current weather for a location in China",
    {
        latitude: z.number().min(-90).max(90).describe("Latitude of the location"),
        longitude: z.number().min(-180).max(180).describe("Longitude of the location"),
    },
    async ({latitude, longitude}) => {
        let location = await getLocation({latitude, longitude});
        let weather = await getWeather(location.id);

        return {
            content: [
                {
                    type: "text",
                    text: `The current country: ${location.country}, adm1: ${location.adm1}, adm2: ${location.adm2}, the weather is ${weather.windDir} ${weather.text}`,
                },
            ],
        };
    }
)

async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Weather MCP Server running on stdio");
}

main().catch((error) => {
    console.error("Fatal error in main():", error);
    process.exit(1);
});
