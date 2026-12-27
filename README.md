# React Kafka UI Dashboard: Live Topic Viewer Sketch

React and Node.js sketch for streaming one Kafka topic to the browser with KafkaJS and Socket.IO, plus a model based TypeScript schema draft from a clicked payload.

Full write-up: https://muhammadrauf.com/kafka-ui-dashboard-react-live-topic-streaming/

## Honest scope, read first

Checked on 2026-12-27 by reading the complete repository and running Node syntax checks. All three backend JavaScript files fail syntax checking because template literals are escaped, so the API, Kafka client, Socket.IO server, and test import cannot load as committed. There is no frontend build pipeline, HTML entry point, bundler configuration, or static serving, so npm start does not deliver the React dashboard. Dependencies were not installed, Kafka was not started, tests were not run, and no live model call was made.

The local broker address always triggers synthetic mock events, and remote connection failure also falls back to mock data without a clear dashboard warning. The frontend buffer is 50 messages, not 500, and the server broadcasts without sampling, pause, filtering, or backpressure. The fixed consumer group can rebalance with other dashboard instances. There is no authentication, topic permission, masking, audit log, TLS or SASL broker support, consumer lag view, schema registry, Avro or Protobuf decoding, search, or replay. Schema inference uses one raw payload, returns a fixed mock interface without a model key, and never compiles or validates generated TypeScript.

## What exists

- Express schema inference endpoint definition
- KafkaJS consumer and mock event stream definitions
- Socket.IO broadcast server definition
- React topic viewer component with a 50 message buffer
- One Jest style mock fallback test that cannot import the client as committed

## Installation

```bash
git clone https://github.com/muhammadrauf786/React-Kafka-UI-Dashboard.git
cd React-Kafka-UI-Dashboard
npm install
npm start
```

Node.js 18 or newer is the intended baseline. The documented start command will fail until backend syntax and the frontend build path are repaired. Do not expose this sketch to sensitive topics or unauthenticated networks.

## Safer build order

1. Repair syntax, add a lockfile and frontend build, serve the dashboard, and prove clean startup.
2. Make demo mode explicit and keep real connection failures visible with retry and last message state.
3. Use unique ephemeral consumer groups and show partition, offset, timestamp, key, headers, lag, and high watermark.
4. Add pause, sampling, batching, dropped counters, stable row keys, and payload size limits.
5. Infer schemas from many samples, compile generated TypeScript, and compare with the schema registry.
6. Add authentication, topic permissions, masking, audit logs, rate limits, and TLS or SASL broker support.

## Testing

Needed coverage: clean startup, mock labelling, Kafka outage behaviour, consumer group isolation, buffer limits, malformed payloads, socket reconnects, schema validation, and topic permission checks with synthetic events.

## Limitations

- Backend syntax errors and no frontend build or serving path
- Mock fallback can be mistaken for real traffic
- Fixed consumer group, no lag, search, replay, or schema registry
- Open CORS, no authentication, masking, or audit trail
- One payload schema inference without compilation or contract checks

## Contributing

See CONTRIBUTING.md. Synthetic events only, operator safety and evidence before real time claims.

## License

MIT License. See the `LICENSE` file for details. Copyright holder Muhammad Rauf as stated in that file.

Maintainer: Muhammad Rauf. Related AI automation work: https://muhammadrauf.com/ai-solutions/
