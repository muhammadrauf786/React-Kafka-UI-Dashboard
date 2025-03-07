# Product Requirements Document (PRD)

**Project Title:** React Kafka UI Dashboard
**Category:** Full Stack Cloud & DevOps
**Target Audience:** Data Engineers, Backend Developers.

## 1. Executive Summary & Objective
Debugging Apache Kafka topics via the CLI is incredibly tedious. The "React Kafka UI Dashboard" is a web-based GUI. It connects to a Kafka broker and provides a real-time feed of messages passing through a specific topic. The AI feature is a "Schema Inferencer"—it analyzes the raw JSON/Avro binary messages and generates a suggested TypeScript interface for the data stream.

## 2. Core Features & Capabilities
- **Kafka Consumer API:** Node.js backend using `kafkajs` to subscribe to topics and consume messages in real-time.
- **WebSocket Streaming:** Pushes consumed Kafka messages to the React frontend instantly using `socket.io`.
- **AI Schema Generation:** The user clicks a message, and the LLM translates the raw JSON payload into a strict TypeScript `interface` or JSON Schema, ready to copy-paste into the codebase.

## 3. Technical Specifications & Architecture
- **Language/Framework:** Node.js (Backend) + React (Frontend).
- **Paradigm:** Event Streaming / Data Visualization.
- **Dependencies:** `kafkajs`, `socket.io`, `express`, `openai`, `react`.

### 3.1 Required Directory Structure
```text
React_Kafka_UI_Dashboard/
├── React_Kafka_UI_Dashboard_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── backend/
│   │   ├── kafka_client.js
│   │   ├── socket_server.js
│   │   └── api.js
│   └── frontend/
│       ├── App.js
│       └── TopicViewer.js
└── tests/
    └── kafka.test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Data Engineering UI" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init React Kafka UI Dashboard`.
  - **Commit 2:** Message: `Build Node.js kafkajs consumer and WebSocket streamer`.
  - **Commit 3:** Message: `Build React real-time data grid and AI schema inferencer`.

## 5. Security & Edge Cases
- **Browser Memory Crash:** A high-throughput Kafka topic can push 10,000 messages a second. Pushing all of this to a React state array will freeze the user's browser. The frontend MUST implement a strict circular buffer (e.g., `const maxMessages = 500;`) and drop the oldest messages to maintain performance.
