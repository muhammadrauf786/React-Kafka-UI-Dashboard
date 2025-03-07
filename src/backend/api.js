require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const OpenAI = require('openai');
const { setupWebSocket } = require('./socket_server');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || 'mock' });

setupWebSocket(io);

app.post('/api/schema/infer', async (req, res) => {
    try {
        const { payload } = req.body;
        
        if (process.env.OPENAI_API_KEY === 'mock' || !process.env.OPENAI_API_KEY) {
            return res.json({
                typescript: \`export interface MockEvent {\\n  userId: string;\\n  event: string;\\n  properties: {\\n    url: string;\\n    duration: number;\\n  };\\n  timestamp: string;\\n}\`
            });
        }

        const systemPrompt = \`You are an Expert TypeScript Developer.
        Analyze the provided JSON payload.
        Generate a strict, well-typed TypeScript interface representing this payload.
        Do not use 'any' if possible. 
        Return ONLY the TypeScript code, without markdown backticks.\`;

        const response = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: payload }
            ],
            temperature: 0.1,
        });

        res.json({ typescript: response.choices[0].message.content.trim() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

server.listen(PORT, () => {
    console.log(\`🚀 React Kafka UI API listening on port \${PORT}\`);
});
