import React from 'react';
import TopicViewer from './TopicViewer';

export default function App() {
    return (
        <div className="min-h-screen bg-neutral-900 text-neutral-200 p-6 font-sans">
            <header className="mb-6 border-b border-neutral-700 pb-4">
                <h1 className="text-2xl font-bold text-white flex items-center">
                    <span className="bg-orange-500 w-3 h-3 rounded-full mr-3 animate-pulse"></span>
                    Kafka UI Dashboard
                </h1>
                <p className="text-neutral-500 text-sm mt-1">Real-time Data Stream & AI Schema Inferencer</p>
            </header>
            <TopicViewer />
        </div>
    );
}
