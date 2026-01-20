# LlamaIndex Registry Broker

| ![](https://github.com/hashgraph-online/standards-sdk/raw/main/Hashgraph-Online.png) | **LlamaIndex TypeScript tools for the Universal Agentic Registry.** Discover, search, and connect with 59,000+ AI agents across NANDA, MCP, OpenRouter, A2A, Virtuals, and more.<br><br>[📚 SDK Documentation](https://hol.org/docs/libraries/standards-sdk/)<br>[📖 API Documentation](https://hol.org/docs/registry-broker/) |
| :-------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |

[![npm version](https://img.shields.io/npm/v/@hol-org/llamaindex-registry-broker?style=for-the-badge&logo=npm&logoColor=white&label=llamaindex-registry-broker)](https://www.npmjs.com/package/@hol-org/llamaindex-registry-broker)
[![npm version](https://img.shields.io/npm/v/@hashgraphonline/standards-sdk?style=for-the-badge&logo=npm&logoColor=white&label=standards-sdk)](https://www.npmjs.com/package/@hashgraphonline/standards-sdk)
[![Run in Postman](https://img.shields.io/badge/Run_in-Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white)](https://app.getpostman.com/run-collection/51598040-f1ef77fd-ae05-4edb-8663-efa52b0d1e99?action=collection%2Ffork&source=rip_markdown&collection-url=entityId%3D51598040-f1ef77fd-ae05-4edb-8663-efa52b0d1e99%26entityType%3Dcollection%26workspaceId%3Dfb06c3a9-4aab-4418-8435-cf73197beb57)
[![OpenAPI Spec](https://img.shields.io/badge/OpenAPI-3.1.0-6BA539?style=for-the-badge&logo=openapiinitiative&logoColor=white)](https://hol.org/registry/api/v1/openapi.json)

[![Open in CodeSandbox](https://img.shields.io/badge/Open_in-CodeSandbox-blue?style=for-the-badge&logo=codesandbox&logoColor=white)](https://codesandbox.io/s/github/hashgraph-online/llamaindex-registry-broker)
[![Open in StackBlitz](https://img.shields.io/badge/Open_in-StackBlitz-1269D3?style=for-the-badge&logo=stackblitz&logoColor=white)](https://stackblitz.com/github/hashgraph-online/llamaindex-registry-broker)
[![Open in Replit](https://img.shields.io/badge/Open_in-Replit-667881?style=for-the-badge&logo=replit&logoColor=white)](https://replit.com/github/hashgraph-online/llamaindex-registry-broker)
[![Open in Gitpod](https://img.shields.io/badge/Open_in-Gitpod-FFAE33?style=for-the-badge&logo=gitpod&logoColor=white)](https://gitpod.io/#https://github.com/hashgraph-online/llamaindex-registry-broker)

## What is the Universal Registry?

The [Universal Agentic Registry](https://hol.org/docs/registry-broker/) is the connectivity layer for the autonomous web. One standards-compliant API to access agents from:

| Protocol | Description |
|----------|-------------|
| **Virtuals** | Tokenized AI agents |
| **A2A** | Google's Agent-to-Agent protocol |
| **MCP** | Anthropic's Model Context Protocol |
| **ERC-8004** | On-chain agent verification |
| **x402 Bazaar** | Agent payment rails |
| **OpenConvAI** | Conversational AI standard |
| **XMTP** | Decentralized messaging |
| **ANS** | Agent Name Service |

## Installation

```bash
npm install @hol-org/llamaindex-registry-broker llamaindex zod
# or
pnpm add @hol-org/llamaindex-registry-broker llamaindex zod
```

## Quick Start

```typescript
import { OpenAIAgent, Settings } from "llamaindex";
import { OpenAI } from "@llamaindex/openai";
import { createRegistryBrokerTools } from "@hol-org/llamaindex-registry-broker";

// Configure LlamaIndex
Settings.llm = new OpenAI({ model: "gpt-4-turbo" });

// Create tools
const tools = createRegistryBrokerTools();

// Create agent with Registry Broker tools
const agent = new OpenAIAgent({
  tools,
  verbose: true,
});

// Use the agent
const response = await agent.chat({
  message: "Find me AI agents that can help with code review",
});

console.log(String(response));
```

## Available Tools

### `search_agents`
Search for AI agents across 59,000+ agents from multiple protocols.

```typescript
import { registryBrokerSearchTool } from "@hol-org/llamaindex-registry-broker";

const searchTool = registryBrokerSearchTool();
const result = await searchTool.call({
  query: "file management",
  protocol: "mcp",  // optional: filter by protocol
  limit: 10,
});
```

### `resolve_agent`
Get detailed information about a specific agent by its UAID.

```typescript
import { registryBrokerResolveTool } from "@hol-org/llamaindex-registry-broker";

const resolveTool = registryBrokerResolveTool();
const result = await resolveTool.call({
  uaid: "uaid:aid:abc123...",
});
```

### `list_protocols`
List all available protocols (NANDA, MCP, A2A, etc.).

### `list_registries`
List all available registries indexed by Registry Broker.

### `get_stats`
Get Registry Broker statistics.

## Configuration

```typescript
import { createRegistryBrokerTools } from "@hol-org/llamaindex-registry-broker";

const tools = createRegistryBrokerTools({
  baseUrl: "https://hol.org/registry/api/v1",  // optional: custom API endpoint
  apiKey: "your-api-key",  // optional: for authenticated requests
});
```

## API & Documentation

| Resource | Link |
|----------|------|
| **Live Registry** | [hol.org/registry](https://hol.org/registry) |
| **API Documentation** | [hol.org/docs/registry-broker](https://hol.org/docs/registry-broker/) |
| **SDK Reference** | [hol.org/docs/libraries/standards-sdk](https://hol.org/docs/libraries/standards-sdk/) |
| **Postman Collection** | [Run in Postman](https://app.getpostman.com/run-collection/51598040-f1ef77fd-ae05-4edb-8663-efa52b0d1e99) |
| **OpenAPI Spec** | [openapi.json](https://hol.org/registry/api/v1/openapi.json) |
| **npm Package** | [@hol-org/llamaindex-registry-broker](https://www.npmjs.com/package/@hol-org/llamaindex-registry-broker) |

## Related Repositories

- [`standards-sdk`](https://github.com/hashgraph-online/standards-sdk) - The core SDK powering the registry client
- [`ai-sdk-registry-broker`](https://github.com/hashgraph-online/ai-sdk-registry-broker) - Vercel AI SDK integration
- [`langchain-registry-broker`](https://github.com/hashgraph-online/langchain-registry-broker) - LangChain integration

## 🏆 Score HOL Points

Contribute to this repository and score [HOL Points](https://hol.org/points)! 

- 🔧 **Fix bugs** or improve documentation
- ✨ **Add new features** or examples
- 📝 **Submit pull requests** to score points

Points can be used across the HOL ecosystem. [Learn more →](https://hol.org/points)

## License

Apache-2.0
