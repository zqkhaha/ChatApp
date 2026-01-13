import React, { useState } from 'react';
import { Screen, FriendRequest, Account } from '../types';
import BottomNav from './BottomNav';

interface SettingsScreenProps {
    onNavigate: (screen: Screen) => void;
    friendRequests: FriendRequest[];
    onAcceptRequest: (id: string) => void;
    onDeclineRequest: (id: string) => void;
    onSendRequest: (username: string) => void;
    onLogout: () => void;
    currentUser: Account | null;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ 
    onNavigate, 
    friendRequests, 
    onAcceptRequest, 
    onDeclineRequest,
    onSendRequest,
    onLogout,
    currentUser
}) => {
    const [addUserQuery, setAddUserQuery] = useState('');

    const handleAddClick = () => {
        if (addUserQuery.trim()) {
            onSendRequest(addUserQuery.trim());
            setAddUserQuery('');
        }
    };

    return (
        <div className="w-full max-w-md bg-ethereal-light dark:bg-ethereal-dark bg-cover bg-fixed bg-no-repeat h-full relative shadow-2xl overflow-hidden flex flex-col font-body">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background-light/50 to-background-light dark:via-background-dark/80 dark:to-background-dark pointer-events-none z-0"></div>
            
            <div className="relative z-10 flex flex-col h-full pt-8 pb-24 overflow-y-auto">
                <div className="px-6 pt-4 mb-2">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-sm font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase">Account Settings</h2>
                        <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center">
                            <span className="material-icons-outlined text-sm text-gray-500 dark:text-gray-400">person</span>
                        </div>
                    </div>

                    <div className="mb-6 text-center">
                        <h1 className="text-5xl font-display font-bold text-gray-900 dark:text-white mb-8 tracking-tight drop-shadow-sm text-center">
                            {currentUser ? currentUser.username : 'Guest'}
                        </h1>
                        
                        <div className="space-y-2 text-left">
                            <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 ml-1 uppercase tracking-wider">Add user by username</label>
                            <div className="flex gap-3">
                                <input 
                                    className="flex-1 bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:ring-1 focus:ring-gray-400 dark:focus:ring-gray-600 focus:border-gray-400 dark:focus:border-gray-600 transition-all shadow-sm" 
                                    placeholder="Enter user name" 
                                    type="text"
                                    value={addUserQuery}
                                    onChange={(e) => setAddUserQuery(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddClick()}
                                />
                                <button 
                                    onClick={handleAddClick}
                                    className="px-5 bg-black dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:shadow-[0_0_15px_rgba(0,0,0,0.3)] dark:hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] transition-all duration-300 transform active:scale-95"
                                >
                                    Add
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 space-y-4">
                        <div className="flex items-center gap-2 mb-2 ml-1">
                            <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Friend Requests</h3>
                            {friendRequests.length > 0 && (
                                <span className="bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold px-1.5 py-0.5 rounded-md">{friendRequests.length}</span>
                            )}
                        </div>

                        {friendRequests.length === 0 ? (
                            <div className="text-center py-6 text-gray-400 text-sm italic">
                                No pending requests...
                            </div>
                        ) : (
                            friendRequests.map((request) => (
                                <div key={request.id} className="group bg-white/60 dark:bg-card-dark/60 backdrop-blur-sm border border-gray-100 dark:border-white/5 rounded-2xl p-4 flex items-center justify-between transition-all hover:bg-white/80 dark:hover:bg-card-dark/80 shadow-sm animate-fade-in-down">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center shadow-inner overflow-hidden">
                                            <span className="font-display font-bold text-lg text-gray-500 dark:text-gray-400">{request.avatarLetter}</span>
                                        </div>
                                        <div>
                                            <p className="font-display font-bold text-sm text-gray-900 dark:text-gray-100">{request.name}</p>
                                            <p className="text-[10px] text-gray-500 dark:text-gray-500 font-medium tracking-wide uppercase">{request.status}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button 
                                            onClick={() => onDeclineRequest(request.id)}
                                            className="bg-gray-200 dark:bg-white/10 text-gray-900 dark:text-gray-300 text-[10px] font-bold uppercase tracking-wider py-2 px-3 rounded-lg hover:bg-gray-300 dark:hover:bg-white/20 transition-colors"
                                        >
                                            Decline
                                        </button>
                                        <button 
                                            onClick={() => onAcceptRequest(request.id)}
                                            className="bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold uppercase tracking-wider py-2 px-3 rounded-lg hover:shadow-lg hover:scale-105 transition-all"
                                        >
                                            Accept
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="mt-8">
                        <button 
                            onClick={onLogout}
                            className="w-full py-4 bg-black dark:bg-white text-white dark:text-black font-display font-bold tracking-[0.2em] text-sm rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg hover:shadow-xl uppercase border border-transparent dark:border-gray-200"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                <BottomNav onNavigate={onNavigate} active="settings" />
            </div>
        </div>
    );
};

export default SettingsScreen;
