const nodeHandlers = require('../engine/nodeHandlers');

describe('Node Handlers Unit Tests', () => {

    test('xmlParser should correctly strip XML tags and return clean text', async () => {
        const handler = nodeHandlers['xmlParser'];
        
        // Mock input containing XML
        const mockInput = {
            ai_text: "<user><name>John Doe</name><email>john@example.com</email></user>"
        };

        const result = await handler({}, mockInput);
        
        // Assert that the tags are gone and the text remains
        expect(result.xml_text).toBe("John Doe john@example.com");
        expect(result.ai_text).toBe("John Doe john@example.com");
    });

    test('xmlParser should handle empty or null inputs gracefully', async () => {
        const handler = nodeHandlers['xmlParser'];
        
        const result = await handler({}, {});
        
        expect(result.xml_text).toBe("No data");
    });

});
