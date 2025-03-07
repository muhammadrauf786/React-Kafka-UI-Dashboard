const { startKafkaConsumer } = require('../src/backend/kafka_client');

describe('Kafka Consumer', () => {
    it('should fallback to mock stream without actual brokers', (done) => {
        let messagesReceived = 0;
        
        // Pass a mock URL to force fallback
        startKafkaConsumer('mock', 'test', (msg) => {
            expect(msg).toHaveProperty('payload');
            expect(msg.topic).toBe('mock.events');
            
            messagesReceived++;
            if (messagesReceived === 1) {
                // Exit after one successful mock emit to prevent hanging test
                done();
            }
        });
    });
});
