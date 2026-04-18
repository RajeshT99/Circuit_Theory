import React, { useState } from 'react';
import { Send } from 'lucide-react';

const ChatControl = ({ onCommand, messages = [] }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim()) {
            onCommand(input);
            setInput('');
        }
    };

    return (
        <div className="flex flex-col h-full bg-white rounded-lg shadow-md p-4">
            <div className="flex-1 overflow-y-auto mb-4 border border-gray-200 rounded p-2 bg-gray-50 flex flex-col gap-2">
                <div className="text-sm text-gray-500 italic p-2 bg-gray-100 rounded self-start">
                    Guide: Welcome! Tell me what to add to the trail. Try "Add a battery" or "Add a slide".
                </div>
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`p-2 rounded text-sm max-w-[80%] ${msg.sender === 'user'
                                ? 'bg-blue-100 self-end text-blue-900'
                                : 'bg-green-100 self-start text-green-900'
                            }`}
                    >
                        <span className="font-bold block text-xs mb-1 uppercase">{msg.sender === 'user' ? 'You' : 'Guide'}</span>
                        {msg.text}
                    </div>
                ))}
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a command..."
                    className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:border-green-500"
                />
                <button type="submit" className="p-2 bg-green-600 text-white rounded hover:bg-green-700">
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
};

export default ChatControl;
