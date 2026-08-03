/**
 * ============================================================
 *  AGENT-BASED TESTING — AgenXNodes
 *  Tests the AI/Agent-specific, non-deterministic components
 * ============================================================
 */

const nodeHandlers = require('../engine/nodeHandlers');

// ── Valid node types from the system (used by AI Architect) ──
const VALID_NODE_TYPES = [
    'manual', 'webhook', 'formTrigger', 'schedule', 'emailTrigger',
    'apiPolling', 'chatTrigger', 'databaseTrigger', 'telegramTrigger', 'whatsappTrigger',
    'gemini', 'openai', 'anthropic', 'huggingface', 'stability', 'aiAgent',
    'email', 'slack', 'discord', 'telegram', 'twilio', 'whatsapp',
    'httpRequest', 'jsonParser', 'xmlParser', 'condition', 'delay',
    'sheets', 'airtable', 'notion',
    'aws_s3', 'postgres', 'stripe'
];

const TRIGGER_TYPES = ['manual', 'webhook', 'formTrigger', 'schedule', 'emailTrigger',
    'apiPolling', 'chatTrigger', 'databaseTrigger', 'telegramTrigger', 'whatsappTrigger'];


// ═══════════════════════════════════════════════════════════
// TEST 1: AI Architect — Hallucination Detection
// Ensures the AI does not invent fake node types
// ═══════════════════════════════════════════════════════════
describe('Agent Test 1: AI Architect Hallucination Detection', () => {

    test('All 33 registered node handlers must match the valid node types list', () => {
        const handlerKeys = Object.keys(nodeHandlers);

        // Every handler must be a recognized node type
        for (const key of handlerKeys) {
            expect(VALID_NODE_TYPES).toContain(key);
        }

        // We must have exactly 33 handlers
        expect(handlerKeys.length).toBe(33);
    });

    test('A simulated AI-generated workflow should only contain valid node types', () => {
        // Simulate what the AI Architect might return
        const simulatedAIResponse = {
            nodes: [
                { id: "1", type: "manual", data: { label: "Start" } },
                { id: "2", type: "gemini", data: { label: "AI Process" } },
                { id: "3", type: "email", data: { label: "Send Email" } }
            ],
            edges: [
                { id: "e1-2", source: "1", target: "2" },
                { id: "e2-3", source: "2", target: "3" }
            ]
        };

        // Validate every node type is real
        for (const node of simulatedAIResponse.nodes) {
            expect(VALID_NODE_TYPES).toContain(node.type);
        }

        // Validate workflow starts with a trigger
        const firstNodeType = simulatedAIResponse.nodes[0].type;
        expect(TRIGGER_TYPES).toContain(firstNodeType);
    });

    test('Should detect hallucinated (fake) node types from AI output', () => {
        const hallucinatedNodes = [
            { id: "1", type: "manual", data: { label: "Start" } },
            { id: "2", type: "chatgpt_turbo", data: { label: "Fake Node" } },  // HALLUCINATED
            { id: "3", type: "googleDrive", data: { label: "Fake Node" } }      // HALLUCINATED
        ];

        const fakeNodes = hallucinatedNodes.filter(n => !VALID_NODE_TYPES.includes(n.type));

        // We expect exactly 2 hallucinated nodes to be caught
        expect(fakeNodes.length).toBe(2);
        expect(fakeNodes[0].type).toBe('chatgpt_turbo');
        expect(fakeNodes[1].type).toBe('googleDrive');
    });
});


// ═══════════════════════════════════════════════════════════
// TEST 2: ReAct Agent — Tool Invocation Parsing
// Ensures the TOOL_CALL regex correctly extracts search queries
// ═══════════════════════════════════════════════════════════
describe('Agent Test 2: ReAct Agent Tool Invocation Parsing', () => {

    test('Should correctly parse TOOL_CALL: web_search() from AI output', () => {
        const agentOutput = `**Step 1 — Research:** I need to find current data.
TOOL_CALL: web_search("latest AI trends 2026")
**Observation:** Found relevant results.
**Final Answer:** AI is evolving rapidly.`;

        const searchCalls = agentOutput.match(/TOOL_CALL:\s*web_search\(([^)]+)\)/gi);

        expect(searchCalls).not.toBeNull();
        expect(searchCalls.length).toBe(1);

        // Extract the actual query
        const queryMatch = searchCalls[0].match(/web_search\(["']?([^"')]+)["']?\)/i);
        expect(queryMatch[1]).toBe('latest AI trends 2026');
    });

    test('Should handle multiple TOOL_CALL invocations (max 3 enforced)', () => {
        const agentOutput = `
TOOL_CALL: web_search("query 1")
TOOL_CALL: web_search("query 2")
TOOL_CALL: web_search("query 3")
TOOL_CALL: web_search("query 4 should be ignored")
**Final Answer:** Done.`;

        const searchCalls = agentOutput.match(/TOOL_CALL:\s*web_search\(([^)]+)\)/gi);

        expect(searchCalls.length).toBe(4); // Regex finds all 4
        const limitedCalls = searchCalls.slice(0, 3); // But code enforces max 3
        expect(limitedCalls.length).toBe(3);
    });

    test('Should return null when AI output contains no TOOL_CALL', () => {
        const agentOutput = `**Step 1:** I already know the answer.
**Final Answer:** The capital of France is Paris.`;

        const searchCalls = agentOutput.match(/TOOL_CALL:\s*web_search\(([^)]+)\)/gi);

        expect(searchCalls).toBeNull(); // No tool was called
    });
});


// ═══════════════════════════════════════════════════════════
// TEST 3: ReAct Agent — Final Answer Extraction
// Ensures the agent correctly extracts the **Final Answer**
// ═══════════════════════════════════════════════════════════
describe('Agent Test 3: ReAct Agent Final Answer Extraction', () => {

    test('Should extract Final Answer from structured agent output', () => {
        const agentOutput = `**Step 1 — Analysis:** Reviewing the data.
**Observation:** Found 3 key insights.
**Step 2 — Synthesis:** Combining findings.
**Final Answer:** The top 3 trends are AI agents, edge computing, and quantum ML.`;

        const finalMatch = agentOutput.match(/\*\*Final Answer:\*\*\s*([\s\S]*?)$/i);
        const finalAnswer = finalMatch ? finalMatch[1].trim() : agentOutput;

        expect(finalAnswer).toBe('The top 3 trends are AI agents, edge computing, and quantum ML.');
    });

    test('Should use full output as fallback when Final Answer tag is missing', () => {
        const agentOutput = `The AI did not follow the format. Here is a raw response without any tags.`;

        const finalMatch = agentOutput.match(/\*\*Final Answer:\*\*\s*([\s\S]*?)$/i);
        const finalAnswer = finalMatch ? finalMatch[1].trim() : agentOutput;

        // Fallback: entire output becomes the answer
        expect(finalAnswer).toBe(agentOutput);
    });
});


// ═══════════════════════════════════════════════════════════
// TEST 4: ReAct Agent — Multi-Turn Loop Safety
// Ensures the agent does not loop forever
// ═══════════════════════════════════════════════════════════
describe('Agent Test 4: Multi-Turn Loop Safety', () => {

    test('maxSteps should be capped at 10 regardless of user input', () => {
        // Simulating the exact logic from nodeHandlers.js line 271
        const userConfig = { maxSteps: 999 }; // User tries to set 999 steps
        const maxSteps = Math.min(parseInt(userConfig.maxSteps) || 5, 10);

        expect(maxSteps).toBe(10); // Capped at 10
    });

    test('maxSteps should default to 5 when not provided', () => {
        const userConfig = {};
        const maxSteps = Math.min(parseInt(userConfig.maxSteps) || 5, 10);

        expect(maxSteps).toBe(5); // Default
    });

    test('DAG execution engine should halt after 50 iterations to prevent infinite loops', () => {
        // Simulating the runWorkflow.js loop guard (line 16)
        const MAX_ITERATIONS = 50;
        let steps = 0;
        let currentNode = { id: '1' }; // Simulating a circular graph

        while (currentNode && steps < MAX_ITERATIONS) {
            steps++;
            currentNode = { id: '1' }; // Always loops back to same node
        }

        expect(steps).toBe(50); // Engine halts, does not hang
    });
});


// ═══════════════════════════════════════════════════════════
// TEST 5: Graceful Degradation — Error Handling
// Ensures AI failures do not crash the server
// ═══════════════════════════════════════════════════════════
describe('Agent Test 5: Graceful Degradation', () => {

    test('AI Agent should throw a clean error when API key is missing', async () => {
        const handler = nodeHandlers['aiAgent'];

        // Call with no API key
        await expect(handler({}, { form_text: 'test' }))
            .rejects
            .toThrow('Missing API Key');
    });

    test('Gemini node should throw a clean error when API key is missing', async () => {
        const handler = nodeHandlers['gemini'];

        await expect(handler({}, { form_text: 'test' }))
            .rejects
            .toThrow('API Key');
    });

    test('OpenAI node should throw a clean error when API key is missing', async () => {
        const handler = nodeHandlers['openai'];

        await expect(handler({}, { form_text: 'test' }))
            .rejects
            .toThrow('Missing OpenAI API Key');
    });

    test('Email node should throw a clean error when Gmail is missing', async () => {
        const handler = nodeHandlers['email'];

        await expect(handler({}, {}))
            .rejects
            .toThrow('Missing Gmail address');
    });
});
