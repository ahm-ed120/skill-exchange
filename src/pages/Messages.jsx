import { useState } from 'react';
import { conversations } from '../data';

export default function Messages() {
    const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
    const [messageInput, setMessageInput] = useState('');
    const [messages, setMessages] = useState(selectedConversation.messages);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!messageInput.trim()) return;

        const newMessage = {
            id: messages.length + 1,
            senderId: 1, // Current user
            text: messageInput,
            timestamp: new Date().toISOString()
        };

        setMessages([...messages, newMessage]);
        setMessageInput('');
    };

    const handleConversationSelect = (conversation) => {
        setSelectedConversation(conversation);
        setMessages(conversation.messages);
    };

    const formatTime = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="flex h-[calc(100vh-5rem)] bg-gray-50">
            {/* Conversations List */}
            <div className="w-80 bg-white border-r border-gray-200 p-4 space-y-3 overflow-y-auto shadow-sm">
                <div className="mb-4">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Messages</h2>
                    <div className="relative">
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search conversations..."
                            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                        />
                    </div>
                </div>

                {conversations.map((conversation) => (
                    <div
                        key={conversation.id}
                        onClick={() => handleConversationSelect(conversation)}
                        className={`p-4 rounded-xl cursor-pointer transition-all border-2 ${selectedConversation.id === conversation.id
                                ? 'bg-indigo-50 border-indigo-200 shadow-md'
                                : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-200'
                            }`}
                    >
                        <div className="flex items-start space-x-3">
                            <div className="relative">
                                <img
                                    src={conversation.user.avatar}
                                    alt={conversation.user.name}
                                    className="w-12 h-12 rounded-xl border-2 border-white shadow-sm"
                                />
                                {conversation.user.online && (
                                    <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between mb-1">
                                    <h4 className={`font-semibold truncate ${selectedConversation.id === conversation.id ? 'text-indigo-900' : 'text-gray-900'
                                        }`}>
                                        {conversation.user.name}
                                    </h4>
                                    {conversation.unread > 0 && (
                                        <span className="flex-shrink-0 w-5 h-5 bg-gradient-to-br from-pink-500 to-rose-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-sm">
                                            {conversation.unread}
                                        </span>
                                    )}
                                </div>
                                <p className={`text-sm truncate ${selectedConversation.id === conversation.id ? 'text-indigo-700' : 'text-gray-500'
                                    }`}>
                                    {conversation.lastMessage}
                                </p>
                                <p className="text-xs text-gray-400 mt-1">
                                    {formatTime(conversation.timestamp)}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Chat Window */}
            <div className="flex-1 flex flex-col bg-gray-50/50">
                {/* Chat Header */}
                <div className="h-20 px-6 border-b border-gray-200 flex items-center justify-between bg-white shadow-sm">
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <img
                                src={selectedConversation.user.avatar}
                                alt={selectedConversation.user.name}
                                className="w-12 h-12 rounded-xl border-2 border-gray-200 shadow-sm"
                            />
                            {selectedConversation.user.online && (
                                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
                            )}
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 text-lg">
                                {selectedConversation.user.name}
                            </h3>
                            <p className="text-sm text-gray-500 font-medium">
                                {selectedConversation.user.online ? 'Active now' : 'Offline'}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                        </button>
                        <button className="p-2.5 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.senderId === 1 ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`max-w-md px-5 py-3.5 rounded-2xl shadow-sm ${message.senderId === 1
                                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-sm shadow-indigo-200'
                                        : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm'
                                    }`}
                            >
                                <p className="text-sm leading-relaxed font-medium">{message.text}</p>
                                <p className={`text-xs mt-1.5 font-medium ${message.senderId === 1 ? 'text-indigo-200' : 'text-gray-400'
                                    }`}>
                                    {formatTime(message.timestamp)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Message Input */}
                <div className="p-6 border-t border-gray-200 bg-white shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                    <form onSubmit={handleSendMessage} className="flex items-center gap-3">
                        <button
                            type="button"
                            className="p-3 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                            </svg>
                        </button>
                        <input
                            type="text"
                            value={messageInput}
                            onChange={(e) => setMessageInput(e.target.value)}
                            placeholder="Type your message..."
                            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-500 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                        />
                        <button
                            type="submit"
                            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-indigo-300 transition-all duration-300"
                        >
                            <svg className="w-5 h-5 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
