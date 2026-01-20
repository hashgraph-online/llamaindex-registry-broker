/**
 * Test for LlamaIndex Registry Broker tools
 * Tests the API calls directly without requiring an LLM
 */

import {
  registryBrokerSearchTool,
  registryBrokerResolveTool,
  registryBrokerProtocolsTool,
  registryBrokerRegistriesTool,
  registryBrokerStatsTool,
} from './tools.js';

interface StatsResult {
  success: boolean;
  stats: Record<string, unknown>;
}

interface ProtocolsResult {
  success: boolean;
  protocols: string[];
}

interface RegistriesResult {
  success: boolean;
  registries: string[];
}

interface SearchResult {
  success: boolean;
  total: number;
  agents: Array<{
    uaid: string;
    name: string;
    protocol: string;
  }>;
}

interface ResolveResult {
  success: boolean;
  agent: {
    name: string;
    registry: string;
  };
}

async function runTests() {
  console.log('🧪 Testing LlamaIndex Registry Broker Tools\n');

  console.log('Test 1: Get Registry Broker Stats');
  console.log('─'.repeat(50));
  try {
    const statsTool = registryBrokerStatsTool();
    const statsResult = (await statsTool.call({})) as StatsResult;
    console.log('Success:', statsResult.success);
    console.log('Stats:', JSON.stringify(statsResult.stats, null, 2).slice(0, 500) + '...\n');
  } catch (error) {
    console.error('Error:', error);
  }

  console.log('Test 2: List Available Protocols');
  console.log('─'.repeat(50));
  try {
    const protocolsTool = registryBrokerProtocolsTool();
    const protocolsResult = (await protocolsTool.call({})) as ProtocolsResult;
    console.log('Success:', protocolsResult.success);
    console.log('Protocols:', protocolsResult.protocols.join(', ') + '\n');
  } catch (error) {
    console.error('Error:', error);
  }

  console.log('Test 3: Search for file management agents');
  console.log('─'.repeat(50));
  try {
    const searchTool = registryBrokerSearchTool();
    const searchResult = (await searchTool.call({
      query: 'file management',
      limit: 5,
    })) as SearchResult;
    console.log('Success:', searchResult.success);
    console.log('Total found:', searchResult.total);
    console.log('Agents:');
    for (const agent of searchResult.agents.slice(0, 5)) {
      console.log(`  - ${agent.name} (${agent.protocol})`);
    }
    console.log('');
  } catch (error) {
    console.error('Error:', error);
  }

  console.log('Test 4: Resolve agent details');
  console.log('─'.repeat(50));
  try {
    const searchTool = registryBrokerSearchTool();
    const searchResult = (await searchTool.call({
      query: 'code review',
      limit: 1,
    })) as SearchResult;

    if (searchResult.agents.length > 0) {
      const uaid = searchResult.agents[0].uaid;
      console.log('Resolving UAID:', uaid);

      const resolveTool = registryBrokerResolveTool();
      const resolveResult = (await resolveTool.call({ uaid })) as ResolveResult;
      console.log('Success:', resolveResult.success);
      console.log('Agent Name:', resolveResult.agent.name);
      console.log('Registry:', resolveResult.agent.registry);
    }
    console.log('');
  } catch (error) {
    console.error('Error:', error);
  }

  console.log('✅ All tests completed!');
}

runTests().catch(console.error);
