import React from 'react';
import { Screen, User } from '../types';
import BottomNav from './BottomNav';

interface ChatListScreenProps {
    onNavigate: (screen: Screen) => void;
    users: User[];
    onChatSelect: (user: User) => void;
}

const ChatListScreen: React.FC<ChatListScreenProps> = ({ onNavigate, users, onChatSelect }) => {
    return (
        <div className="w-full max-w-md bg-ethereal-light dark:bg-ethereal-dark bg-cover bg-fixed bg-no-repeat h-full relative shadow-2xl overflow-hidden flex flex-col font-body">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-light/50 to-background-light dark:via-background-dark/80 dark:to-background-dark pointer-events-none z-0"></div>
            
            <div className="relative z-10 flex flex-col h-full pt-10">
                {/* Search Bar */}
                <div className="px-6 mb-4 mt-6">
                    <div className="relative">
                        <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500">
                            <span className="material-icons-outlined text-lg">search</span>
                        </span>
                        <input 
                            className="w-full bg-white dark:bg-card-dark border-none rounded-xl py-3 pl-12 pr-4 text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-600 focus:ring-1 focus:ring-gray-400 dark:focus:ring-gray-600 shadow-sm transition-all" 
                            placeholder="Search for souls..." 
                            type="text"
                        />
                    </div>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto px-4 pb-20 space-y-1 scroll-smooth">
                    {users.map((user) => (
                        <div 
                            key={user.id}
                            onClick={() => onChatSelect(user)}
                            className={`group relative flex items-center p-3 rounded-xl transition-all duration-300 cursor-pointer ${user.name === 'Eclipse Group' ? 'bg-white dark:bg-card-dark/40 shadow-sm border border-transparent dark:border-white/5 hover:bg-gray-50 dark:hover:bg-card-dark' : 'hover:bg-white dark:hover:bg-white/5'} ${user.name === 'Unknown' ? 'opacity-70' : ''}`}
                        >
                            <div className="relative mr-4">
                                <div className={`w-14 h-14 rounded-full overflow-hidden ${user.name === 'Eclipse Group' ? 'shadow-lg' : user.name === 'Concert Hall 04' ? 'shadow-md ring-2 ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark ring-gray-900 dark:ring-gray-100' : ''} ${!user.avatar ? 'bg-gray-200 dark:bg-accent-dark flex items-center justify-center' : ''}`}>
                                    {user.avatar ? (
                                        <img 
                                            alt={`${user.name} avatar`} 
                                            className={`w-full h-full object-cover ${user.name === 'Eclipse Group' ? 'grayscale' : user.name === 'Shizuku' ? 'grayscale opacity-80 group-hover:opacity-100 transition-opacity' : user.name === 'Kaito' ? 'grayscale contrast-150' : user.name === 'Unknown' ? 'grayscale brightness-50' : 'filter brightness-110 contrast-125'}`}
                                            src={user.avatar}
                                        />
                                    ) : (
                                        <span className="font-display text-xl text-gray-500 dark:text-gray-400">{user.name.charAt(0).toUpperCase()}</span>
                                    )}
                                </div>
                            </div>
                            
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className={`text-base font-bold truncate font-display ${user.name === 'Eclipse Group' ? 'text-gray-900 dark:text-white' : 'text-gray-900 dark:text-gray-100'}`}>
                                        {user.name}
                                    </h3>
                                </div>
                                <p className={`text-sm truncate flex items-center ${user.name === 'Eclipse Group' ? 'text-gray-900 dark:text-white font-medium' : 'text-gray-600 dark:text-gray-400'}`}>
                                    {user.name === 'Concert Hall 04' && <span className="material-icons-outlined text-[14px] mr-1 text-primary">done_all</span>}
                                    {user.attachment ? (
                                        <>Attached a file: <span className="italic ml-1">{user.attachment}</span></>
                                    ) : (
                                        user.status
                                    )}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <BottomNav onNavigate={onNavigate} active="people" />
            </div>
        </div>
    );
};

export default ChatListScreen;