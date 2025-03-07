import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const MAX_MESSAGES = 50; // Smaller for demo visibility, PRD says 500

export default function TopicViewer() {
    const [messages, setMessages] = useState([]);
    const [selectedMsg, setSelectedMsg] = useState(null);
    const [schema, setSchema] = useState('');
    const [loading, setLoading] = useState(false);
    
    // Prevent memory crash with circular buffer logic in state update
    useEffect(() => {
        const socket = io('http://localhost:3000');
        
        socket.on('kafka_message', (msg) => {
            setMessages(prev => {
                const newArr = [msg, ...prev];
                if (newArr.length > MAX_MESSAGES) {
                    return newArr.slice(0, MAX_MESSAGES); // Drop oldest
                }
                return newArr;
            });
        });

        return () => socket.disconnect();
    }, []);

    const inferSchema = async (payload) => {
        setSelectedMsg(payload);
        setSchema('');
        setLoading(true);
        
        try {
            const res = await fetch('http://localhost:3000/api/schema/infer', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ payload })
            });
            const data = await res.json();
            setSchema(data.typescript);
        } catch (e) {
            setSchema('// Error inferring schema');
        }
        setLoading(false);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[80vh]">
            <div className="lg:col-span-2 bg-neutral-800 rounded shadow border border-neutral-700 flex flex-col overflow-hidden">
                <div className="bg-neutral-950 px-4 py-2 text-xs font-mono text-neutral-400 border-b border-neutral-700 flex justify-between">
                    <span>LIVE STREAM</span>
                    <span>Buffer: {messages.length}/{MAX_MESSAGES}</span>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-sm">
                    {messages.length === 0 ? <p className="text-neutral-500">Waiting for messages...</p> : null}
                    
                    {messages.map((msg, i) => (
                        <div 
                            key={i} 
                            onClick={() => inferSchema(msg.payload)}
                            className="p-3 bg-neutral-900 border border-neutral-700 hover:border-orange-500 cursor-pointer rounded transition-colors"
                        >
                            <div className="flex justify-between text-xs text-neutral-500 mb-1">
                                <span>Offset: {msg.offset}</span>
                                <span>{msg.topic}</span>
                            </div>
                            <div className="text-emerald-400 truncate">
                                {msg.payload}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-neutral-800 rounded shadow border border-neutral-700 flex flex-col p-4">
                <h2 className="text-white font-bold mb-4">AI Schema Inference</h2>
                
                {selectedMsg ? (
                    <div className="flex-1 flex flex-col">
                        <div className="mb-4">
                            <span className="text-xs text-neutral-400 mb-1 block">Selected Payload:</span>
                            <pre className="bg-neutral-950 p-2 rounded text-xs text-blue-300 overflow-x-auto">
                                {JSON.stringify(JSON.parse(selectedMsg), null, 2)}
                            </pre>
                        </div>
                        
                        <div className="flex-1 flex flex-col">
                            <span className="text-xs text-neutral-400 mb-1 block">Generated TypeScript:</span>
                            <textarea 
                                readOnly
                                value={loading ? 'Inferring schema...' : schema}
                                className="flex-1 bg-neutral-950 border border-neutral-700 rounded p-4 text-orange-400 font-mono text-sm resize-none focus:outline-none"
                            />
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-neutral-500 text-sm text-center">
                        Click on a message in the stream to generate its TypeScript interface.
                    </div>
                )}
            </div>
        </div>
    );
}
