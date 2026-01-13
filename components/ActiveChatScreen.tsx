import React, { useState, useEffect, useRef } from 'react';
import chatBg from '../assets/chat-bg.png';
import { Screen, Message, User, Account } from '../types';

interface ActiveChatScreenProps {
    onNavigate: (screen: Screen) => void;
    chatUser: User | null;
    currentUser: Account | null;
    messages: Message[];
    onSendMessage: (text: string) => void;
    onSendImage: (file: File) => void;
}

const ActiveChatScreen: React.FC<ActiveChatScreenProps> = ({ 
    onNavigate, 
    chatUser, 
    currentUser, 
    messages, 
    onSendMessage,
    onSendImage
}) => {
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputText.trim()) return;
        onSendMessage(inputText);
        setInputText('');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    const handlePickImage = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        onSendImage(file);
        event.target.value = '';
    };

    if (!chatUser || !currentUser) return null;

    return (
        <div className="w-full max-w-md h-full relative bg-white dark:bg-background-dark overflow-hidden shadow-2xl flex flex-col font-body">
            {/* Background */}
            <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
                <img 
                    alt="Chat background sketch" 
                    className="w-full h-full object-cover filter grayscale contrast-125 brightness-50" 
                    src={chatBg}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background-dark/80 via-background-dark/50 to-background-dark"></div>
            </div>

            {/* Header */}
            <header className="relative z-20 px-4 pt-12 pb-4 flex items-center justify-between glass-effect border-b border-gray-200 dark:border-white/10 bg-white/70 dark:bg-black/40">
                <button 
                    onClick={() => onNavigate('chatList')}
                    className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
                >
                    <span className="material-icons-round text-2xl dark:text-gray-300">arrow_back_ios_new</span>
                </button>
                <div className="flex flex-col items-center">
                    <div className="relative">
                        <div className={`w-12 h-12 rounded-full overflow-hidden border-2 border-primary/50 p-0.5 ${!chatUser.avatar ? 'bg-gray-700 flex items-center justify-center' : ''}`}>
                             {chatUser.avatar ? (
                                <img 
                                    alt={`${chatUser.name} Avatar`} 
                                    className="w-full h-full object-cover rounded-full filter grayscale contrast-125" 
                                    src={chatUser.avatar}
                                />
                             ) : (
                                <span className="font-display text-xl text-white">{chatUser.name.charAt(0).toUpperCase()}</span>
                             )}
                        </div>
                    </div>
                    <h1 className="font-display font-bold text-sm tracking-widest mt-1 glow-text text-gray-900 dark:text-white uppercase">{chatUser.name}</h1>
                </div>
                <div className="w-10"></div> 
            </header>

            {/* Messages Area */}
            <main className="flex-1 overflow-y-auto p-4 space-y-6 relative z-10 scroll-smooth">
                {messages.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full opacity-30 text-center">
                        <span className="material-icons-outlined text-4xl mb-2">auto_awesome</span>
                        <p className="font-hand text-lg">Start a new sketch...</p>
                    </div>
                )}

                {messages.map((msg) => {
                    const isMe = msg.sender === currentUser.username;
                    return (
                        <div key={msg.id} className={`flex items-end space-x-2 group ${isMe ? 'justify-end' : ''}`}>
                             {!isMe && (
                                 <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 opacity-70 mb-1">
                                    {chatUser.avatar ? (
                                        <img alt="Sender Avatar" className="w-full h-full object-cover filter grayscale" src={chatUser.avatar}/>
                                    ) : (
                                        <div className="w-full h-full bg-gray-600 flex items-center justify-center text-xs text-white">
                                            {chatUser.name.charAt(0)}
                                        </div>
                                    )}
                                 </div>
                             )}
                             
                             <div className={`max-w-[75%]`}>
                                 {msg.image ? (
                                     <div className={`bg-white dark:bg-bubble-sent p-1 rounded-2xl ${isMe ? 'rounded-br-sm' : 'rounded-bl-sm'} shadow-lg border border-gray-300 dark:border-white/20 overflow-hidden relative`}>
                                         <img alt="Attachment" className="rounded-xl w-full h-40 object-cover filter grayscale contrast-125" src={msg.image}/>
                                     </div>
                                 ) : (
                                     <div className={`${isMe ? 'bg-white dark:bg-bubble-sent rounded-br-sm border-gray-300 dark:border-white/20 glow-border' : 'bg-gray-200 dark:bg-bubble-received rounded-bl-sm border-transparent dark:border-white/5'} p-3.5 rounded-2xl text-sm leading-relaxed ${isMe ? 'text-gray-900 dark:text-white shadow-lg' : 'text-gray-800 dark:text-gray-200 shadow-md'} border`}>
                                         <p>{msg.text}</p>
                                     </div>
                                 )}
                                 
                                 {isMe && (
                                    <div className="flex justify-end mt-1 space-x-1 items-center">
                                        <span className="text-[10px] text-gray-400">{msg.timestamp}</span>
                                        <span className="material-icons-round text-[12px] text-primary">done_all</span>
                                    </div>
                                 )}
                             </div>
                        </div>
                    );
                })}
                
                <div ref={messagesEndRef} />
            </main>

            {/* Input Footer */}
            <footer className="absolute bottom-0 w-full z-30 bg-white/80 dark:bg-black/80 glass-effect border-t border-gray-200 dark:border-white/10 px-4 py-3 pb-8">
                <div className="flex items-center space-x-3">
                    <button
                        onClick={handlePickImage}
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
                    >
                        <span className="material-icons-round text-2xl">add_circle_outline</span>
                    </button>
                    <input
                        ref={fileInputRef}
                        className="hidden"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                    <div className="flex-1 relative">
                        <input 
                            className="w-full bg-gray-100 dark:bg-white/5 border-none rounded-full py-3 px-4 pl-4 text-sm focus:ring-1 focus:ring-primary/50 text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-500 transition-all" 
                            placeholder="Echo into the void..." 
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                    </div>
                    <button 
                        onClick={handleSend}
                        className="p-2.5 bg-gray-900 dark:bg-white rounded-full text-white dark:text-black hover:scale-105 transition-transform shadow-lg shadow-white/10"
                    >
                        <span className="material-icons-round text-xl transform translate-x-0.5">send</span>
                    </button>
                </div>
            </footer>
        </div>
    );
};

export default ActiveChatScreen;
