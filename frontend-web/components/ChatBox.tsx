'use client';

import { useState, useEffect, useRef } from 'react';

interface Message {
    id: string;
    sender: string;
    content: string;
    timestamp: Date;
    isMe: boolean;
}

export function ChatBox({ tradeId }: { tradeId: string }) {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', sender: 'System', content: 'Trade started. Please pay the seller.', timestamp: new Date(), isMe: false }
    ]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        // TODO: Send to backend (Socket.io)
        const msg = {
            id: Date.now().toString(),
            sender: 'Me',
            content: newMessage,
            timestamp: new Date(),
            isMe: true
        };
        setMessages([...messages, msg]);
        setNewMessage('');
    };

    return (
        <div className="flex flex-col h-[500px] bg-gray-900 border border-gray-800 rounded-lg">
            <div className="p-4 border-b border-gray-800 bg-gray-800/50">
                <h3 className="font-bold text-white">Trade Chat</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[70%] rounded-lg p-3 ${msg.isMe
                                ? 'bg-brand-action text-brand-base rounded-br-none'
                                : 'bg-gray-800 text-gray-200 rounded-bl-none'
                            }`}>
                            {!msg.isMe && <p className="text-xs font-bold mb-1 opacity-70">{msg.sender}</p>}
                            <p>{msg.content}</p>
                            <p className="text-xs opacity-50 mt-1 text-right">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-4 border-t border-gray-800 flex gap-2">
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-gray-800 text-white rounded px-4 py-2 border border-gray-700 focus:border-brand-action outline-none"
                />
                <button
                    type="submit"
                    className="bg-brand-action text-brand-base font-bold px-6 py-2 rounded hover:opacity-90 transition-opacity"
                >
                    Send
                </button>
            </form>
        </div>
    );
}
