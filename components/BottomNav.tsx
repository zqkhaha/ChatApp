import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
    onNavigate: (screen: Screen) => void;
    active: 'people' | 'settings';
}

const BottomNav: React.FC<BottomNavProps> = ({ onNavigate, active }) => {
    return (
        <nav className="absolute bottom-0 w-full bg-white/90 dark:bg-[#0A0A0C]/90 glass-effect border-t border-gray-200 dark:border-white/5 pb-6 pt-3 px-12 z-30">
            <div className="flex justify-around items-center">
                <button 
                    onClick={() => onNavigate('chatList')}
                    className="flex flex-col items-center gap-1 group w-16"
                >
                    <span className={`material-icons-outlined text-2xl transition-transform ${active === 'people' ? 'text-gray-900 dark:text-white scale-110' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`}>people_outline</span>
                    <span className={`text-[10px] font-medium ${active === 'people' ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`}>People</span>
                </button>
                <button 
                    onClick={() => onNavigate('settings')}
                    className="flex flex-col items-center gap-1 group w-16"
                >
                    <span className={`material-icons-outlined text-2xl transition-transform ${active === 'settings' ? 'text-gray-900 dark:text-white scale-110' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`}>settings</span>
                    <span className={`text-[10px] font-medium ${active === 'settings' ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'}`}>Settings</span>
                </button>
            </div>
        </nav>
    );
};

export default BottomNav;