'use client';

import PageTransition from '@/components/PageTransition';
import { MessageSquare, Search, Plus, User, MoreHorizontal, CheckCheck } from 'lucide-react';

export default function ChatPage() {
    const chats = [
        { id: 1, name: 'Alex Rivera', lastMsg: 'I have sent the payment, please check', time: '2m ago', unread: 2, online: true },
        { id: 2, name: 'Crypto Exchange Support', lastMsg: 'Your KYC has been approved!', time: '1h ago', unread: 0, online: true },
        { id: 3, name: 'Sarah Chen', lastMsg: 'Waiting for escrow release...', time: '5h ago', unread: 0, online: false },
        { id: 4, name: 'Trade Bot #42', lastMsg: 'Trade #8291 completed successfully', time: '1d ago', unread: 0, online: true },
    ];

    return (
        <PageTransition>
            <div className="p-4 space-y-6 pb-28">
                <header className="flex justify-between items-center py-2">
                    <h2 className="text-2xl font-bold text-white">Messages</h2>
                    <button className="w-10 h-10 rounded-xl bg-[#D4AF37] flex items-center justify-center text-black shadow-lg shadow-[#D4AF37]/20 active:scale-95 transition-all">
                        <Plus size={20} />
                    </button>
                </header>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" size={18} />
                    <input
                        type="text"
                        placeholder="Search messages..."
                        className="w-full h-12 bg-black border border-white/10 rounded-2xl pl-12 pr-4 text-sm text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    />
                </div>

                {/* Chat List */}
                <div className="space-y-4">
                    {chats.map((chat) => (
                        <div key={chat.id} className="flex items-center gap-4 group cursor-pointer">
                            <div className="relative">
                                <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center border border-white/10 shadow-lg group-hover:border-[#D4AF37]/60 transition-colors overflow-hidden">
                                    <User className="text-white/40" size={24} />
                                    <div className="absolute inset-0 bg-[#D4AF37] opacity-0 group-hover:opacity-10 transition-opacity"></div>
                                </div>
                                {chat.online && (
                                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-[#D4AF37] border-4 border-black rounded-full"></div>
                                )}
                            </div>

                            <div className="flex-1 min-w-0 border-b border-white/10 pb-4">
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-white truncate text-sm">{chat.name}</h4>
                                    <p className="text-[10px] text-white/50">{chat.time}</p>
                                </div>
                                <div className="flex justify-between items-center">
                                    <p className={`text-xs truncate ${chat.unread > 0 ? 'text-[#D4AF37] font-medium' : 'text-white/50'}`}>
                                        {chat.lastMsg}
                                    </p>
                                    {chat.unread > 0 ? (
                                        <div className="h-5 min-w-5 px-1 bg-[#D4AF37] rounded-full flex items-center justify-center text-[10px] font-black text-black ml-2">
                                            {chat.unread}
                                        </div>
                                    ) : (
                                        <CheckCheck size={14} className="text-white/40 ml-2" />
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </PageTransition>
    );
}
