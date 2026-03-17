'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { Paperclip, Download, X, FileText, Image as ImageIcon } from 'lucide-react';

interface Message {
    id: string;
    sender: string;
    content: string;
    timestamp: Date;
    isMe: boolean;
    file?: {
        name: string;
        url: string;
        type: string;
    };
}

export function ChatBox({ tradeId }: { tradeId: string }) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            sender: 'System',
            content: 'Trade started. Please complete payment and upload proof.',
            timestamp: new Date(),
            isMe: false
        }
    ]);
    const [newMessage, setNewMessage] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('File size must be less than 5MB');
                return;
            }
            // Validate file type
            const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
            if (!allowedTypes.includes(file.type)) {
                alert('Only PDF, JPG, and PNG files are allowed');
                return;
            }
            setSelectedFile(file);
        }
    };

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() && !selectedFile) return;

        // TODO: Send to backend (Socket.io) and upload file
        const msg: Message = {
            id: Date.now().toString(),
            sender: 'Me',
            content: newMessage || (selectedFile ? 'Sent a file' : ''),
            timestamp: new Date(),
            isMe: true,
            file: selectedFile ? {
                name: selectedFile.name,
                url: URL.createObjectURL(selectedFile), // In production, this would be the uploaded file URL
                type: selectedFile.type
            } : undefined
        };
        setMessages([...messages, msg]);
        setNewMessage('');
        setSelectedFile(null);
    };

    const FilePreview = ({ file }: { file: { name: string; type: string } }) => {
        const isImage = file.type.startsWith('image/');
        return (
            <div className="flex items-center gap-2 p-2 rounded-lg bg-white/10 border border-white/20">
                {isImage ? (
                    <ImageIcon className="w-4 h-4" />
                ) : (
                    <FileText className="w-4 h-4" />
                )}
                <span className="text-xs flex-1 truncate">{file.name}</span>
                <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    className="p-1 hover:bg-white/10 rounded"
                >
                    <X className="w-3 h-3" />
                </button>
            </div>
        );
    };

    return (
        <div className="flex flex-col h-[600px] bg-black border border-white/10 rounded-2xl shadow-lg shadow-black/40">
            {/* Header */}
            <div className="p-4 border-b border-white/10 bg-black rounded-t-2xl">
                <h3 className="font-bold text-white">Trade Chat</h3>
                <p className="text-xs text-white/60">Trade ID: {tradeId}</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] rounded-2xl p-3 ${msg.isMe
                                ? 'bg-[#D4AF37] text-black rounded-br-none'
                                : msg.sender === 'System'
                                    ? 'bg-white/10 text-white rounded-bl-none'
                                    : 'bg-white/10 text-white rounded-bl-none'
                            }`}>
                            {!msg.isMe && msg.sender !== 'System' && (
                                <p className="text-xs font-bold mb-1 opacity-80">{msg.sender}</p>
                            )}
                            {msg.sender === 'System' && (
                                <p className="text-xs font-bold mb-1 opacity-80">System</p>
                            )}
                            <p className="text-sm">{msg.content}</p>

                            {/* File Attachment */}
                            {msg.file && (
                                <div className="mt-2 p-2 rounded-lg bg-white/20 border border-white/30">
                                    <div className="flex items-center gap-2 mb-2">
                                        {msg.file.type.startsWith('image/') ? (
                                            <ImageIcon className="w-4 h-4" />
                                        ) : (
                                            <FileText className="w-4 h-4" />
                                        )}
                                        <span className="text-xs flex-1 truncate">{msg.file.name}</span>
                                    </div>
                                    {msg.file.type.startsWith('image/') && (
                                        <img
                                            src={msg.file.url}
                                            alt={msg.file.name}
                                            className="w-full rounded-lg max-h-48 object-cover"
                                        />
                                    )}
                                    <a
                                        href={msg.file.url}
                                        download={msg.file.name}
                                        className="flex items-center gap-1 mt-2 text-xs hover:underline"
                                    >
                                        <Download className="w-3 h-3" />
                                        Download
                                    </a>
                                </div>
                            )}

                            <p className="text-xs opacity-70 mt-1 text-right">
                                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleSend} className="p-4 border-t border-white/10 bg-black rounded-b-2xl">
                {selectedFile && (
                    <div className="mb-3">
                        <FilePreview file={selectedFile} />
                    </div>
                )}
                <div className="flex gap-2">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        accept="image/*,.pdf"
                        className="hidden"
                    />
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="p-2.5 rounded-xl border border-white/20 hover:border-[#D4AF37] hover:bg-white/5 transition-all"
                        title="Attach file"
                    >
                        <Paperclip className="w-5 h-5 text-white/70" />
                    </button>
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 px-4 py-2.5 rounded-xl border border-white/20 bg-black text-white placeholder:text-white/50 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
                    />
                    <Button
                        type="submit"
                        variant="primary"
                        className="px-6"
                        isDisabled={!newMessage.trim() && !selectedFile}
                    >
                        Send
                    </Button>
                </div>
            </form>
        </div>
    );
}
