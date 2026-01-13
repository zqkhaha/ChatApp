import React, { useState } from 'react';
import { Screen, Account } from '../types';

interface RegisterScreenProps {
    onNavigate: (screen: Screen) => void;
    onRegister: (account: Account) => void;
}

const RegisterScreen: React.FC<RegisterScreenProps> = ({ onNavigate, onRegister }) => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleRegister = () => {
        if (!username || !email || !password) {
            alert("Username, email, and password are required.");
            return;
        }
        onRegister({ username, email, password });
    };

    return (
        <div className="relative w-full max-w-md h-full bg-background-light dark:bg-background-dark font-hand antialiased flex flex-col transition-colors duration-300 overflow-hidden">
            {/* Background Texture & Image */}
            <div className="absolute inset-0 z-0 overflow-hidden bg-white dark:bg-black">
                <img 
                    alt="Sketchy anime portrait background" 
                    className="w-full h-full object-cover object-top opacity-30 dark:opacity-40 mix-blend-multiply dark:mix-blend-normal transform scale-110 grayscale contrast-125 brightness-110" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDenZnpPLiJO1vMnBkC4psa7USjVTGapQVTknPnWfPshxGJEHguak-sKfBaXHTY847hvvPYEE32edQbCBWGHICu06y9f0LW_2qjbI6mUgxFNqDRuVPSrKlj3isua-TwTlEKAqe9_q-9Pl5_UCCdCsSiN3dTQ204E3KWkTQHccQvQs3A7AZkbI6XMRlQrBpuKbCMmRqUnZMhEQsG-lufyA87Xo_gLIgq4ElSnglnfxH7hC695jKUsER_mQXn1BgNxatJd916x7XyawB"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/80 to-white dark:from-black/60 dark:via-black/80 dark:to-black"></div>
                <div className="absolute inset-0 texture-overlay opacity-30 dark:opacity-20 grayscale"></div>
            </div>

            <div className="relative z-10 flex-grow flex flex-col justify-center px-6 sm:px-12 w-full max-w-md mx-auto">
                <div className="mb-10 text-center">
                    <h1 className="font-display text-5xl text-black dark:text-white mb-2 tracking-wide drop-shadow-sm">Join the Chat</h1>
                    <p className="text-xl text-neutral-600 dark:text-neutral-400 italic font-bold">Sketch your identity.</p>
                </div>

                <div className="space-y-8 w-full">
                    <div className="group relative">
                        <div className="flex items-end pb-1 border-b-2 border-black dark:border-white transition-colors">
                            <span className="material-symbols-outlined text-black dark:text-white mr-4 text-2xl mb-1">person</span>
                            <input 
                                className="w-full bg-transparent border-none p-0 text-xl text-black dark:text-white placeholder-neutral-500 dark:placeholder-neutral-400 focus:ring-0 font-hand tracking-wider h-10" 
                                id="username" 
                                placeholder="Username" 
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="group relative">
                        <div className="flex items-end pb-1 border-b-2 border-black dark:border-white transition-colors">
                            <span className="material-symbols-outlined text-black dark:text-white mr-4 text-2xl mb-1">mail</span>
                            <input 
                                className="w-full bg-transparent border-none p-0 text-xl text-black dark:text-white placeholder-neutral-500 dark:placeholder-neutral-400 focus:ring-0 font-hand tracking-wider h-10" 
                                id="email" 
                                placeholder="Email Address" 
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="group relative">
                        <div className="flex items-end pb-1 border-b-2 border-black dark:border-white transition-colors">
                            <span className="material-symbols-outlined text-black dark:text-white mr-4 text-2xl mb-1">lock</span>
                            <input 
                                className="w-full bg-transparent border-none p-0 text-xl text-black dark:text-white placeholder-neutral-500 dark:placeholder-neutral-400 focus:ring-0 font-hand tracking-wider h-10" 
                                id="password" 
                                placeholder="Password" 
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="h-4"></div>

                    <button 
                        onClick={handleRegister}
                        className="w-full bg-black dark:bg-white text-white dark:text-black font-display text-2xl py-4 px-4 rounded-sm shadow-sketch dark:shadow-sketch-white hover:translate-y-[2px] hover:shadow-none transition-all duration-200 focus:ring-2 focus:ring-offset-2 focus:ring-black dark:focus:ring-white"
                    >
                        Create Account
                    </button>
                </div>

                <div className="mt-10 text-center">
                    <button 
                        onClick={() => onNavigate('login')}
                        className="inline-flex items-center text-lg text-black dark:text-white hover:opacity-70 transition-opacity font-hand underline underline-offset-4 decoration-2"
                    >
                        <span className="material-symbols-outlined text-lg mr-2 font-bold">arrow_back</span>
                        Back to Login
                    </button>
                </div>
            </div>

            <div className="absolute top-6 right-6 z-50">
                <button 
                    onClick={() => document.documentElement.classList.toggle('dark')}
                    className="p-2 rounded-full border-2 border-black dark:border-white bg-white/50 dark:bg-black/50 backdrop-blur-sm text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                >
                    <span className="material-symbols-outlined block dark:hidden">dark_mode</span>
                    <span className="material-symbols-outlined hidden dark:block">light_mode</span>
                </button>
            </div>
        </div>
    );
};

export default RegisterScreen;
