const { startKafkaConsumer } = require('./kafka_client');

function setupWebSocket(io) {
    const brokers = process.env.KAFKA_BROKERS || 'mock';
    const topic = process.env.KAFKA_TOPIC || 'test.topic';

    // Broadcast messages to all connected UI clients
    const onKafkaMessage = (msg) => {
        io.emit('kafka_message', msg);
    };

    startKafkaConsumer(brokers, topic, onKafkaMessage);

    io.on('connection', (socket) => {
        console.log(\`[WS] UI Client connected: \${socket.id}\`);
        
        socket.on('disconnect', () => {
            console.log(\`[WS] UI Client disconnected: \${socket.id}\`);
        });
    });
}

module.exports = { setupWebSocket };
