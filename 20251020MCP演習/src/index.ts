#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import dotenv from "dotenv";

dotenv.config();

const BRAVE_API_KEY = process.env.SEARCH_MCP_API_KEY;
const MCP_NAME = process.env.MCP_NAME ?? "search-mcp";
const BRAVE_BASE_URL = "https://api.search.brave.com/res/v1";

// Type definitions for Brave Search API
interface BraveSearchParams {
  q: string;
  country?: string;
  search_lang?: string;
  ui_lang?: string;
  count?: number;
  offset?: number;
  safesearch?: "off" | "moderate" | "strict";
  freshness?: string;
  text_decorations?: boolean;
  spellcheck?: boolean;
  result_filter?: string;
  goggles_id?: string;
  units?: "metric" | "imperial";
  extra_snippets?: boolean;
  summary?: boolean;
}

interface LocalPoisParams {
  ids: string[];
}

interface LocalDescriptionsParams {
  ids: string[];
}

interface RichSearchParams {
  callback_key: string;
}

// Helper function to make Brave API requests
async function braveApiRequest(
  endpoint: string,
  params?: Record<string, any>
): Promise<any> {
  if (!BRAVE_API_KEY) {
    throw new Error(
      "SEARCH_MCP_API_KEY environment variable is not set. Please provide your Brave Search API key."
    );
  }

  const url = new URL(`${BRAVE_BASE_URL}${endpoint}`);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          value.forEach(v => url.searchParams.append(key, String(v)));
        } else {
          url.searchParams.append(key, String(value));
        }
      }
    });
  }

  const response = await fetch(url.toString(), {
    headers: {
      "Accept": "application/json",
      "Accept-Encoding": "gzip",
      "X-Subscription-Token": BRAVE_API_KEY,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Brave API request failed: ${response.status} ${response.statusText}\n${errorText}`
    );
  }

  return await response.json();
}

// Define available tools
const tools: Tool[] = [
  {
    name: "web_search",
    description:
      "Search the web using Brave Search API. Returns web search results including titles, descriptions, URLs, and optional rich content.",
    inputSchema: {
      type: "object",
      properties: {
        q: {
          type: "string",
          description: "The search query string",
        },
        country: {
          type: "string",
          description: "Country code for search results (e.g., 'US', 'JP')",
        },
        search_lang: {
          type: "string",
          description: "Search language (e.g., 'en', 'ja')",
        },
        count: {
          type: "number",
          description: "Number of results to return (default: 10, max: 20)",
        },
        offset: {
          type: "number",
          description: "Pagination offset",
        },
        safesearch: {
          type: "string",
          enum: ["off", "moderate", "strict"],
          description: "Safe search filtering level",
        },
        freshness: {
          type: "string",
          description:
            "Filter results by age (e.g., 'pd' for past day, 'pw' for past week, 'pm' for past month, 'py' for past year)",
        },
        enable_rich_callback: {
          type: "boolean",
          description: "Enable rich search results callback",
        },
      },
      required: ["q"],
    },
  },
  {
    name: "local_pois",
    description:
      "Get detailed information about local points of interest (POIs) using their IDs from a web search. Returns enriched location data including pictures and web results.",
    inputSchema: {
      type: "object",
      properties: {
        ids: {
          type: "array",
          items: { type: "string" },
          description:
            "Array of location IDs from web search results (max 20 IDs)",
          maxItems: 20,
        },
      },
      required: ["ids"],
    },
  },
  {
    name: "local_descriptions",
    description:
      "Get AI-generated descriptions for local points of interest using their IDs from a web search.",
    inputSchema: {
      type: "object",
      properties: {
        ids: {
          type: "array",
          items: { type: "string" },
          description:
            "Array of location IDs from web search results (max 20 IDs)",
          maxItems: 20,
        },
      },
      required: ["ids"],
    },
  },
  {
    name: "rich_search",
    description:
      "Fetch rich search results (weather, sports, stocks, etc.) using a callback key from web search results. Requires enable_rich_callback=true in web_search.",
    inputSchema: {
      type: "object",
      properties: {
        callback_key: {
          type: "string",
          description:
            "Callback key from web search response (found in rich.hint.callback_key)",
        },
      },
      required: ["callback_key"],
    },
  },
];

// Create and configure the server
const server = new Server(
  {
    name: MCP_NAME,
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register tool list handler
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools };
});

// Register tool call handler
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "web_search": {
        const params = args as unknown as BraveSearchParams;
        const searchParams: Record<string, any> = {
          q: params.q,
          country: params.country,
          search_lang: params.search_lang,
          ui_lang: params.ui_lang,
          count: params.count,
          offset: params.offset,
          safesearch: params.safesearch,
          freshness: params.freshness,
          text_decorations: params.text_decorations,
          spellcheck: params.spellcheck,
          result_filter: params.result_filter,
          goggles_id: params.goggles_id,
          units: params.units,
          extra_snippets: params.extra_snippets,
          summary: params.summary,
        };

        if ((args as any).enable_rich_callback) {
          searchParams.enable_rich_callback = 1;
        }

        const result = await braveApiRequest("/web/search", searchParams);

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "local_pois": {
        const params = args as unknown as LocalPoisParams;
        if (!params.ids || params.ids.length === 0) {
          throw new Error("At least one location ID is required");
        }
        if (params.ids.length > 20) {
          throw new Error("Maximum 20 location IDs allowed");
        }

        const result = await braveApiRequest("/local/pois", { ids: params.ids });

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "local_descriptions": {
        const params = args as unknown as LocalDescriptionsParams;
        if (!params.ids || params.ids.length === 0) {
          throw new Error("At least one location ID is required");
        }
        if (params.ids.length > 20) {
          throw new Error("Maximum 20 location IDs allowed");
        }

        const result = await braveApiRequest("/local/descriptions", { ids: params.ids });

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      case "rich_search": {
        const params = args as unknown as RichSearchParams;
        if (!params.callback_key) {
          throw new Error("callback_key is required");
        }

        const result = await braveApiRequest("/web/rich", {
          callback_key: params.callback_key,
        });

        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result, null, 2),
            },
          ],
        };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: "text",
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`${MCP_NAME} MCP server running on stdio`);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
