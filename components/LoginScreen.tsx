import React, { useState } from 'react';
import { Screen, Account } from '../types';

interface LoginScreenProps {
    onNavigate: (screen: Screen) => void;
    onLogin: (account: Account) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onNavigate, onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = () => {
        if (!username || !password) {
            alert("Please enter both username and password.");
            return;
        }
        onLogin({ username, password });
    };

    return (
        <div className="w-full max-w-md h-full relative bg-white dark:bg-background-dark overflow-hidden flex flex-col justify-between font-sketch antialiased">
            {/* Background Image and Overlays */}
            <div className="absolute inset-0 z-0 w-full h-full grayscale">
                <img 
                    alt="Hand drawn sketch of anime character" 
                    className="w-full h-full object-cover object-top opacity-100 dark:invert dark:opacity-80 transition-all duration-700" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-LNrlQNUVXLDGZGLvxDk-a4XRmk8IbtwTSr2nfh2bTaZjVxKd1gxzf7wQ9oeGZuntmJjGFykDTrOm4mbBtVM2NN-KVL8r16heFuy2qPBLSmJ9aVf32jmOBiaMOemC0adsJvOLHbhMNf1C8l3v0Jj9Niz6UYp2sO3YNiWtCot3tqX0L_I7xetFt_CQzSJz03L9wDkxvfvwgiRX2RdhU71reBbxvM9ppnu-YvaX4iQSbqa0IS0LC2RAGmSCKyBkqkGliItShx2DkPrr"
                />
                <div className="absolute inset-0 bg-grain pointer-events-none opacity-50 z-10 mix-blend-multiply dark:mix-blend-overlay"></div>
                <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to top, #0f0f0f 20%, rgba(15, 15, 15, 0.9) 50%, rgba(15, 15, 15, 0.4) 100%)' }}></div>
            </div>

            <div className="relative z-20 flex flex-col justify-between h-full px-8 py-10 sm:px-10">
                {/* Logo Area */}
                <div className="w-full flex justify-center pt-4 animate-fade-in-down">
                    <div className="group flex flex-col items-center gap-2 cursor-pointer">
                        <div className="relative w-14 h-14 flex items-center justify-center">
                            <svg className="absolute inset-0 w-full h-full text-black dark:text-white stroke-current fill-none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" viewBox="0 0 100 100">
                                <path d="M20,80 C5,70 5,30 20,20 C40,-5 80,-5 90,20 C105,45 90,80 60,85 L45,95 L40,85 C30,85 25,83 20,80 Z"></path>
                            </svg>
                            <span className="material-icons-round text-2xl text-black dark:text-white group-hover:scale-110 transition-transform duration-300">edit</span>
                        </div>
                        <h1 className="text-lg font-bold tracking-widest uppercase border-b border-transparent group-hover:border-black dark:group-hover:border-white transition-colors text-black dark:text-white">
                            Sketch<span className="font-light">Chat</span>
                        </h1>
                    </div>
                </div>

                <div className="flex-grow"></div>

                {/* Form Area */}
                <div className="w-full max-w-sm mx-auto flex flex-col gap-8 mb-8">
                    <div className="text-center mb-2">
                        <h2 className="text-3xl font-extrabold mb-1 tracking-tight text-black dark:text-white">
                            Welcome back
                        </h2>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                            Enter your details to continue.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="relative">
                            <input 
                                className="block w-full px-0 py-2 bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 appearance-none focus:outline-none focus:ring-0 focus:border-black dark:focus:border-white peer input-sketchy transition-colors duration-300 placeholder-transparent text-lg font-medium text-black dark:text-white" 
                                id="username" 
                                placeholder=" " 
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                            <label className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-black dark:peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 font-display uppercase tracking-wide" htmlFor="username">
                                Username
                            </label>
                        </div>
                        <div className="relative">
                            <input 
                                className="block w-full px-0 py-2 bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-600 appearance-none focus:outline-none focus:ring-0 focus:border-black dark:focus:border-white peer input-sketchy transition-colors duration-300 placeholder-transparent text-lg font-medium text-black dark:text-white" 
                                id="password" 
                                placeholder=" " 
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <label className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-black dark:peer-focus:text-white peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 font-display uppercase tracking-wide" htmlFor="password">
                                Password
                            </label>
                        </div>
                    </div>

                    <div className="space-y-4 pt-4">
                        <button 
                            onClick={handleSubmit}
                            className="w-full group relative bg-white dark:bg-zinc-900 border border-black dark:border-white text-black dark:text-white py-4 px-6 rounded-xl shadow-sketch dark:shadow-sketch-dark hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200 overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2 font-bold tracking-wide">
                                LOGIN
                            </span>
                        </button>
                        <button 
                            onClick={() => onNavigate('register')}
                            className="w-full group relative bg-black dark:bg-white border border-black dark:border-white text-white dark:text-black py-4 px-6 rounded-xl shadow-lg hover:shadow-xl active:scale-[0.98] transition-all duration-200"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2 font-bold tracking-wide">
                                CREATE ACCOUNT
                                <span className="material-icons-round text-sm opacity-70 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;