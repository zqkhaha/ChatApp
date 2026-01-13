import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import ChatListScreen from './components/ChatListScreen';
import ActiveChatScreen from './components/ActiveChatScreen';
import SettingsScreen from './components/SettingsScreen';
import { Screen, User, FriendRequest, Account, Message } from './types';

const App: React.FC = () => {
    const [currentScreen, setCurrentScreen] = useState<Screen>('login');
    
    // Auth State
    const [accounts, setAccounts] = useState<Account[]>([
        { username: 'Astrid', password: 'password' }, // Pre-seed for testing
        { username: 'Lumi', password: 'password' },
        { username: 'Kael', password: 'password' }
    ]);
    const [currentUser, setCurrentUser] = useState<Account | null>(null);
    const [activeChatUser, setActiveChatUser] = useState<User | null>(null);

    // Data State
    // Stores friends for each user: { [username]: User[] }
    const [friendsMap, setFriendsMap] = useState<Record<string, User[]>>({
        'Astrid': [
            {
                id: '1',
                name: 'Concert Hall 04',
                avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBMYHEtCgkErpuzuX27zENP1fAZ9-7yoXQG2Ht_s_Xs_CnwBPAYXty5T4Vfoo-z-zUQYTNTGVglc-qMSJWe2drEHQ7_Ju1w12izIdp2KWKwqZF15-uc7IWbaFQP1HFIzN3-IUfmfhnmdNCrUhF6YX2s6BKYAWFRoEJR9y7UZgQs5yXIyXHr1l8P601fUFjGoC8RJ0xrdBH1S1wz7B_-LS-tLoUelqIpYcdn4Xo1zB_hiFSKfEFMUfv3EpTGP7A6j8ArJpFJ4QMV-q71',
                status: 'The lighting setup is ready.',
                isGroup: true
            },
            {
                id: '2',
                name: 'Eclipse Group',
                avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCqKFVRIg0USjvGvMulwx8JdNZ4FkffsghHMricnt7Tw8f6N1yNVUMuCzH9TfpVp-F45zShd-caMoHrfDNyC0q8k5Dwr2jxqUrlBu8K-kmqVUVC0ZVhVXtE--Qu0jNp338n2Cpg0w-BuyECq_Zq3H5chkrlssZroBV9M3LUQNizCu7FAhCaxS_SgU8mMxwDOZJLeyJ7Ze0xt6fN75QPrz_EQVKfCult7BQ9ZhojEF0ZciJkVjCUtD6qhHwqZ-F_558CaU_TXiG8CTRQ',
                status: "Did you see the latest sketch? It's...",
                isGroup: true
            },
            {
                id: '3',
                name: 'Shizuku',
                avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5_Ia_DOEQCcW4a2qio_PZgItH1HdDL8bpA2wBFR1w-a7Hu2bmqc8-RH5h_K267dSuiVqV5i5lh4_5Kx-kAVnC0PuWVujSc_A8-KqEpQLzsnFndrKuSXQT6QjQDk0ApEP4ZRTBAfCCn2fb_67FKC78J4o19I-xJc6v6jUTkPDt6oqRXPs2MhuBs_ljU0ewVRXIVVxTA51_TntRzrDfCuLyEnjRH9rMxbzsV2-O6NwYfK3o-PNsJRTv1SwN3Ha4Jj6EVGBv7zSOprg4',
                attachment: 'darkness.png'
            },
            {
                id: '4',
                name: 'Kaito',
                avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQb0WGXmgUe9zn9hysnQz1VQ5cuP0Ok0LP-_NqIBIX_4m_HxJm0n8s_4tRQQUwqJHAINIiS8xSHOTQ59Mx_TLS8jrSZrHQeIIoOO6oaqNuoL5Y9KyFZf9tHkKYKnmZD6tQD0zFEpkmi9Uf9NUKc0aQ5qJb79QdJv_6xQUmQSqU3iDnLFMvkKD8lX7pq3GQQX3aX_LHn5fYLeqXIGs3XrK8BVjgESg9yxt5scGhVRFC_b0UCJZlMHnYbdt7iUm8Wihcw9DoqSvX-3wp',
                status: "I'll be waiting at the entrance."
            },
            {
                id: '5',
                name: 'Noir Team',
                avatar: '',
                status: 'Meeting rescheduled to midnight.',
                isGroup: true
            },
            {
                id: '6',
                name: 'Unknown',
                avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPBz21un1GcZPZzzPwnHjQcDXWrBsLo-lUpsbkSoN1R7Yk0YCIZOpePCJIpOr2HBeWFTMYVltIlo-Z4VMmFpoLd_F7MWnfxA4uG3FEnktHcLePBzRiy97DRAq5nTmNMG4q4_BuqVDeXuu-T1OFHrZmn72i9Hc-54pgYocfqFUrVaNX3sWmjCcbXvDU0KPiBWx0z290jIeGIMriz5xb8h1_ehe2txVqYzmNKb4avRx5dCX7FRLl6hZ7YVGNCuF5ohxu2-Kf_tCbRgF6',
                status: 'Where are you?'
            }
        ]
    });

    const [allFriendRequests, setAllFriendRequests] = useState<FriendRequest[]>([
        { id: 1, from: 'Lumi', to: 'Astrid', name: 'Lumi', avatarLetter: 'L', status: 'Sent a request' },
        { id: 2, from: 'Kael', to: 'Astrid', name: 'Kael', avatarLetter: 'K', status: 'Sent a request' }
    ]);

    // Global Message Store
    const [messages, setMessages] = useState<Message[]>([]);

    // Derived state for the current user view
    const users = currentUser ? (friendsMap[currentUser.username] || []) : [];
    const myFriendRequests = currentUser ? allFriendRequests.filter(req => req.to === currentUser.username) : [];
    
    // Filter messages for the active conversation
    const currentChatMessages = (currentUser && activeChatUser) 
        ? messages.filter(m => 
            (m.sender === currentUser.username && m.receiver === activeChatUser.name) || 
            (m.sender === activeChatUser.name && m.receiver === currentUser.username)
          )
        : [];

    // Auth Handlers
    const handleRegister = (account: Account) => {
        if (accounts.some(a => a.username === account.username)) {
            alert("Username already exists.");
            return;
        }
        setAccounts(prev => [...prev, account]);
        setCurrentUser(account);
        setCurrentScreen('chatList');
    };

    const handleLogin = (account: Account) => {
        const validUser = accounts.find(a => a.username === account.username && a.password === account.password);
        if (validUser) {
            setCurrentUser(validUser);
            setCurrentScreen('chatList');
        } else {
            alert("Invalid credentials or user does not exist. Please register first.");
        }
    };

    const handleChatSelect = (user: User) => {
        setActiveChatUser(user);
        setCurrentScreen('activeChat');
    };

    const handleSendMessage = (text: string) => {
        if (!currentUser || !activeChatUser) return;
        
        const newMessage: Message = {
            id: Date.now().toString(),
            sender: currentUser.username,
            receiver: activeChatUser.name,
            text,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        
        setMessages(prev => [...prev, newMessage]);
    };

    const handleSendFriendRequest = (targetUsername: string) => {
        if (!currentUser) return;
        
        // Validation
        if (targetUsername === currentUser.username) {
            alert("You cannot add yourself.");
            return;
        }
        
        const targetAccount = accounts.find(a => a.username === targetUsername);
        if (!targetAccount) {
            alert("User not found.");
            return;
        }

        const alreadyFriends = users.some(u => u.name === targetUsername);
        if (alreadyFriends) {
            alert("User is already in your friend list.");
            return;
        }

        const existingRequest = allFriendRequests.find(
            req => req.from === currentUser.username && req.to === targetUsername
        );
        if (existingRequest) {
            alert("Request already sent.");
            return;
        }

        // Add Request
        const newRequest: FriendRequest = {
            id: Date.now(),
            from: currentUser.username,
            to: targetUsername,
            name: currentUser.username,
            avatarLetter: currentUser.username.charAt(0).toUpperCase(),
            status: 'Sent a request'
        };

        setAllFriendRequests(prev => [...prev, newRequest]);
        alert(`Friend request sent to ${targetUsername}!`);
    };

    const handleAcceptRequest = (id: number) => {
        if (!currentUser) return;

        const request = allFriendRequests.find(req => req.id === id);
        if (request) {
            // Remove from requests
            setAllFriendRequests(prev => prev.filter(req => req.id !== id));
            
            // Create friend entries for BOTH users (Mutual Friendship)
            const newFriendForMe: User = {
                id: `new-${Date.now()}-1`,
                name: request.from,
                avatar: '', 
                status: 'Connected recently',
                isGroup: false
            };

            const newFriendForThem: User = {
                id: `new-${Date.now()}-2`,
                name: currentUser.username,
                avatar: '',
                status: 'Connected recently',
                isGroup: false
            };

            setFriendsMap(prev => ({
                ...prev,
                [currentUser.username]: [newFriendForMe, ...(prev[currentUser.username] || [])],
                [request.from]: [newFriendForThem, ...(prev[request.from] || [])]
            }));
        }
    };

    const handleDeclineRequest = (id: number) => {
        setAllFriendRequests(prev => prev.filter(req => req.id !== id));
    };

    const renderScreen = () => {
        switch (currentScreen) {
            case 'login':
                return <LoginScreen onNavigate={setCurrentScreen} onLogin={handleLogin} />;
            case 'register':
                return <RegisterScreen onNavigate={setCurrentScreen} onRegister={handleRegister} />;
            case 'chatList':
                return <ChatListScreen onNavigate={setCurrentScreen} users={users} onChatSelect={handleChatSelect} />;
            case 'activeChat':
                return (
                    <ActiveChatScreen 
                        key={activeChatUser?.id} 
                        onNavigate={setCurrentScreen} 
                        chatUser={activeChatUser}
                        currentUser={currentUser}
                        messages={currentChatMessages}
                        onSendMessage={handleSendMessage}
                    />
                );
            case 'settings':
                return (
                    <SettingsScreen 
                        onNavigate={setCurrentScreen} 
                        friendRequests={myFriendRequests}
                        onAcceptRequest={handleAcceptRequest}
                        onDeclineRequest={handleDeclineRequest}
                        onSendRequest={handleSendFriendRequest}
                        currentUser={currentUser}
                    />
                );
            default:
                return <LoginScreen onNavigate={setCurrentScreen} onLogin={handleLogin} />;
        }
    };

    return (
        <div className="w-full h-screen overflow-hidden flex justify-center bg-gray-900">
            {renderScreen()}
        </div>
    );
};

export default App;