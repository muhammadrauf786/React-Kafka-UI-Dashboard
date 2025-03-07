const { Kafka } = require('kafkajs');

let consumer = null;

async function startKafkaConsumer(brokers, topic, onMessage) {
    if (!brokers || brokers === 'mock' || brokers.includes('localhost:9092')) {
        console.warn("⚠️ No Kafka brokers configured or local test mode. Running mock event stream...");
        return startMockStream(onMessage);
    }

    try {
        const kafka = new Kafka({ clientId: 'react-kafka-ui', brokers: brokers.split(',') });
        consumer = kafka.consumer({ groupId: 'ui-dashboard-group' });

        await consumer.connect();
        await consumer.subscribe({ topic, fromBeginning: false });

        console.log(\`✅ Connected to Kafka. Subscribed to \${topic}\`);

        await consumer.run({
            eachMessage: async ({ topic, partition, message }) => {
                const payload = message.value.toString();
                onMessage({ topic, partition, offset: message.offset, payload });
            },
        });
    } catch (error) {
        console.error("Kafka connection error:", error.message);
        console.log("Falling back to Mock Stream.");
        startMockStream(onMessage);
    }
}

function startMockStream(onMessage) {
    setInterval(() => {
        const payload = JSON.stringify({
            userId: \`usr_\${Math.floor(Math.random() * 10000)}\`,
            event: "page_view",
            properties: { url: "/dashboard", duration: Math.random() * 100 },
            timestamp: new Date().toISOString()
        });
        
        onMessage({
            topic: 'mock.events',
            partition: 0,
            offset: Math.floor(Math.random() * 1000).toString(),
            payload
        });
    }, 1500); // Emits every 1.5 seconds
}

module.exports = { startKafkaConsumer };
