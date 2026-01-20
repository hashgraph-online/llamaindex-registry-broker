/**
 * LlamaIndex TypeScript Tools for Registry Broker - Universal AI Agent Discovery
 *
 * These tools allow AI applications built with LlamaIndex to discover and
 * search for AI agents across multiple protocols (NANDA, MCP, OpenRouter, A2A,
 * Virtuals, etc.) using the Registry Broker universal index.
 *
 * @see https://hol.org/docs/api/registry-broker
 */

import { tool, type JSONValue } from 'llamaindex';
import { z } from 'zod';

const DEFAULT_BASE_URL = 'https://hol.org/registry/api/v1';

export interface RegistryBrokerToolsOptions {
  baseUrl?: string;
  apiKey?: string;
}

interface SearchHit {
  uaid: string;
  name?: string;
  description?: string;
  protocol?: string;
  registry?: string;
  capabilities?: string[];
  endpoints?: { primary?: string };
  profile?: { display_name?: string; description?: string };
  trustScore?: number;
}

interface SearchResult {
  hits: SearchHit[];
  total: number;
  page: number;
  limit: number;
}

interface ResolvedAgent {
  uaid: string;
  name?: string;
  description?: string;
  protocol?: string;
  registry?: string;
  capabilities?: string[];
  endpoints?: Record<string, unknown>;
  profile?: { display_name?: string; description?: string };
  metadata?: Record<string, unknown>;
  trustScore?: number;
  lastSeen?: string;
  createdAt?: string;
}

async function fetchJson<T>(
  baseUrl: string,
  path: string,
  options?: { apiKey?: string; params?: Record<string, string | number | undefined> }
): Promise<T> {
  const url = new URL(path, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`);

  if (options?.params) {
    Object.entries(options.params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (options?.apiKey) {
    headers['Authorization'] = `Bearer ${options.apiKey}`;
  }

  const response = await fetch(url.toString(), { headers });

  if (!response.ok) {
    throw new Error(`Registry Broker API error: ${response.status} ${response.statusText}`);
  }

  return response.json() as Promise<T>;
}

/**
 * Search for AI agents across multiple protocols using Registry Broker.
 */
export function registryBrokerSearchTool(options: RegistryBrokerToolsOptions = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;

  async function searchAgents({
    query,
    protocol,
    registry,
    limit = 10,
    page = 1,
  }: {
    query: string;
    protocol?: string;
    registry?: string;
    limit?: number;
    page?: number;
  }): Promise<JSONValue> {
    const results = await fetchJson<SearchResult>(baseUrl, 'search', {
      apiKey: options.apiKey,
      params: { q: query, limit, page, registry, protocol },
    });

    if (!results.hits || results.hits.length === 0) {
      return {
        success: true,
        message: 'No agents found matching your criteria',
        agents: [] as JSONValue[],
        total: 0,
        page: page,
        limit: limit,
      };
    }

    const agents: JSONValue[] = results.hits.map((hit) => ({
      uaid: hit.uaid,
      name: hit.name || hit.profile?.display_name || 'Unknown Agent',
      description: hit.description || hit.profile?.description || '',
      protocol: hit.protocol || hit.registry || '',
      registry: hit.registry || '',
      capabilities: hit.capabilities || [],
      endpoint: hit.endpoints?.primary || '',
      trustScore: hit.trustScore ?? 0,
    }));

    return {
      success: true,
      total: results.total,
      page: results.page,
      limit: results.limit,
      agents,
    };
  }

  return tool(searchAgents, {
    name: 'search_agents',
    description: `Search for AI agents across 59,000+ agents from multiple protocols including NANDA, MCP, OpenRouter, A2A, Virtuals, Olas, and more. Use this to find specialized AI agents for specific tasks.`,
    parameters: z.object({
      query: z.string().describe('Natural language search query for finding AI agents'),
      protocol: z
        .string()
        .optional()
        .describe('Filter by protocol: nanda, mcp, openrouter, a2a, virtuals, olas'),
      registry: z.string().optional().describe('Filter by specific registry'),
      limit: z.number().optional().default(10).describe('Maximum results to return'),
      page: z.number().optional().default(1).describe('Page number for pagination'),
    }),
  });
}

/**
 * Get detailed information about a specific AI agent by its UAID.
 */
export function registryBrokerResolveTool(options: RegistryBrokerToolsOptions = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;

  async function resolveAgent({ uaid }: { uaid: string }): Promise<JSONValue> {
    const response = await fetchJson<{ agent: ResolvedAgent }>(
      baseUrl,
      `resolve/${encodeURIComponent(uaid.trim())}`,
      { apiKey: options.apiKey }
    );
    const agent = response.agent;

    const agentData: JSONValue = {
      uaid: agent.uaid,
      name: agent.name || agent.profile?.display_name || '',
      description: agent.description || agent.profile?.description || '',
      protocol: agent.protocol || '',
      registry: agent.registry || '',
      capabilities: agent.capabilities || [],
      endpoints: JSON.parse(JSON.stringify(agent.endpoints || {})) as JSONValue,
      profile: agent.profile
        ? {
            display_name: agent.profile.display_name || '',
            description: agent.profile.description || '',
          }
        : {},
      metadata: JSON.parse(JSON.stringify(agent.metadata || {})) as JSONValue,
      trustScore: agent.trustScore ?? 0,
      lastSeen: agent.lastSeen || '',
      createdAt: agent.createdAt || '',
    };

    return {
      success: true,
      agent: agentData,
    };
  }

  return tool(resolveAgent, {
    name: 'resolve_agent',
    description: `Get detailed information about a specific AI agent by its UAID (Universal Agent ID). Use this after searching to get full details before interacting with an agent.`,
    parameters: z.object({
      uaid: z.string().describe('The UAID of the agent to resolve'),
    }),
  });
}

/**
 * List all available protocols supported by Registry Broker.
 */
export function registryBrokerProtocolsTool(options: RegistryBrokerToolsOptions = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;

  async function listProtocols(): Promise<JSONValue> {
    const protocols = await fetchJson<{ protocols: string[] }>(baseUrl, 'protocols', {
      apiKey: options.apiKey,
    });
    return {
      success: true,
      protocols: protocols.protocols,
    };
  }

  return tool(listProtocols, {
    name: 'list_protocols',
    description: `List all available agent protocols supported by Registry Broker (NANDA, MCP, A2A, etc.)`,
    parameters: z.object({}),
  });
}

/**
 * List all available registries indexed by Registry Broker.
 */
export function registryBrokerRegistriesTool(options: RegistryBrokerToolsOptions = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;

  async function listRegistries(): Promise<JSONValue> {
    const registries = await fetchJson<{ registries: string[] }>(baseUrl, 'registries', {
      apiKey: options.apiKey,
    });
    return {
      success: true,
      registries: registries.registries,
    };
  }

  return tool(listRegistries, {
    name: 'list_registries',
    description: `List all available agent registries indexed by Registry Broker`,
    parameters: z.object({}),
  });
}

/**
 * Get Registry Broker statistics.
 */
export function registryBrokerStatsTool(options: RegistryBrokerToolsOptions = {}) {
  const baseUrl = options.baseUrl || DEFAULT_BASE_URL;

  async function getStats(): Promise<JSONValue> {
    const stats = await fetchJson<JSONValue>(baseUrl, 'stats', {
      apiKey: options.apiKey,
    });
    return {
      success: true,
      stats,
    };
  }

  return tool(getStats, {
    name: 'get_stats',
    description: `Get Registry Broker statistics including total agents indexed, protocols, and registries`,
    parameters: z.object({}),
  });
}

/**
 * Create all Registry Broker tools with shared configuration.
 * Returns an array of tools suitable for passing to LlamaIndex agents.
 */
export function createRegistryBrokerTools(options: RegistryBrokerToolsOptions = {}) {
  return [
    registryBrokerSearchTool(options),
    registryBrokerResolveTool(options),
    registryBrokerProtocolsTool(options),
    registryBrokerRegistriesTool(options),
    registryBrokerStatsTool(options),
  ];
}
