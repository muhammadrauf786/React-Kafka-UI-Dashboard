# React Kafka UI Dashboard

A Data Engineering UI to monitor Apache Kafka topics in real-time. Eliminates the need to use cumbersome CLI tools by streaming messages directly to a React dashboard via WebSockets. It also includes an AI Schema Inferencer that translates raw JSON payloads into strict TypeScript interfaces.

## Features
- **Kafka Streaming:** Connects to any Kafka broker and streams topics using \`kafkajs\`.
- **Performance Optimized UI:** Implements a strict circular buffer (max 500 messages) in React to prevent high-throughput topics from crashing the browser tab.
- **AI Schema Inference:** Click on any streaming message to instantly generate a TypeScript interface based on its structure.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set Environment Variables:
   ```
   KAFKA_BROKERS=localhost:9092
   KAFKA_TOPIC=events.user.signup
   OPENAI_API_KEY=your_key
   ```
3. Run the Dashboard:
   ```bash
   npm start
   ```

*(Note: If no Kafka broker is accessible, the backend will automatically generate synthetic mock events to demonstrate the real-time UI).*

**Author:** Muhammad Rauf
