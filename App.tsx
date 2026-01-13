import React, { useEffect, useMemo, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import ChatListScreen from './components/ChatListScreen';
import ActiveChatScreen from './components/ActiveChatScreen';
import SettingsScreen from './components/SettingsScreen';
import { Screen, User, FriendRequest, Account, Message } from './types';
import { supabase } from './supabaseClient';

type FriendRow = {
    friend_id: string;
    friend?: {
        id: string;
        username: string;
        avatar_url: string | null;
        status: string | null;
    } | null;
};

type MessageRow = {
    id: string;
    sender_id: string;
    receiver_id: string;
    body: string | null;
    image_url: string | null;
    created_at: string;
};

const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const App: React.FC = () => {
    const [currentScreen, setCurrentScreen] = useState<Screen>('login');
    const [session, setSession] = useState<Session | null>(null);
    const [currentUser, setCurrentUser] = useState<Account | null>(null);
    const [activeChatUser, setActiveChatUser] = useState<User | null>(null);
    const [friends, setFriends] = useState<User[]>([]);
    const [friendRequests, setFriendRequests] = useState<FriendRequest[]>([]);
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(false);
    const storageBucket = import.meta.env.VITE_SUPABASE_STORAGE_BUCKET || 'chat-images';

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => setSession(data.session));
        const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            setSession(nextSession);
        });
        return () => authListener.subscription.unsubscribe();
    }, []);

    useEffect(() => {
        if (!session?.user) {
            setCurrentUser(null);
            setActiveChatUser(null);
            setFriends([]);
            setFriendRequests([]);
            setMessages([]);
            setCurrentScreen('login');
            return;
        }

        void loadProfileAndData(session.user.id);
    }, [session]);

    const users = useMemo(() => friends, [friends]);

    const loadProfileAndData = async (userId: string) => {
        setLoading(true);
        const { data, error } = await supabase
            .from('profiles')
            .select('id, username, email')
            .eq('id', userId)
            .single();

        if (error || !data) {
            setLoading(false);
            alert('Failed to load profile.');
            return;
        }

        setCurrentUser({ id: data.id, username: data.username, email: data.email ?? undefined });
        await Promise.all([loadFriends(data.id), loadFriendRequests(data.id, data.username)]);
        setCurrentScreen('chatList');
        setLoading(false);
    };

    const loadFriends = async (userId: string) => {
        const { data, error } = await supabase
            .from('friendships')
            .select('friend_id, friend:profiles!friendships_friend_id_fkey(id, username, avatar_url, status)')
            .eq('user_id', userId);

        if (error) {
            return;
        }

        const mapped = (data as FriendRow[] | null)?.map((row) => ({
            id: row.friend?.id ?? row.friend_id,
            name: row.friend?.username ?? 'Unknown',
            avatar: row.friend?.avatar_url ?? '',
            status: row.friend?.status ?? 'Available',
            isGroup: false
        })) ?? [];

        setFriends(mapped);
    };

    const loadFriendRequests = async (userId: string, username: string) => {
        const { data, error } = await supabase
            .from('friend_requests')
            .select('id, status, from_user, to_user, from_profile:profiles!friend_requests_from_user_fkey(username)')
            .eq('to_user', userId)
            .eq('status', 'pending');

        if (error) {
            return;
        }

        const mapped = (data ?? []).map((request) => ({
            id: request.id,
            from: request.from_profile?.username ?? 'Unknown',
            to: username,
            name: request.from_profile?.username ?? 'Unknown',
            avatarLetter: (request.from_profile?.username ?? 'U').charAt(0).toUpperCase(),
            status: 'Sent a request'
        }));

        setFriendRequests(mapped);
    };

    const loadMessages = async (userId: string, chatUserId: string, chatUsername: string) => {
        const { data, error } = await supabase
            .from('messages')
            .select('id, sender_id, receiver_id, body, image_url, created_at')
            .or(
                `and(sender_id.eq.${userId},receiver_id.eq.${chatUserId}),and(sender_id.eq.${chatUserId},receiver_id.eq.${userId})`
            )
            .order('created_at', { ascending: true });

        if (error) {
            return;
        }

        const mapped = (data as MessageRow[] | null)?.map((row) => ({
            id: row.id,
            sender: row.sender_id === userId ? currentUser?.username ?? '' : chatUsername,
            receiver: row.receiver_id === userId ? currentUser?.username ?? '' : chatUsername,
            text: row.body ?? undefined,
            image: row.image_url ?? undefined,
            timestamp: formatTime(row.created_at)
        })) ?? [];

        setMessages(mapped);
    };

    const handleRegister = async (account: Account) => {
        if (!account.username || !account.password || !account.email) {
            alert('Username, email, and password are required.');
            return;
        }

        const { error } = await supabase.auth.signUp({
            email: account.email,
            password: account.password,
            options: {
                data: { username: account.username }
            }
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert('Account created. Check your email if confirmation is required.');
    };

    const handleLogin = async (account: Account) => {
        if (!account.email || !account.password) {
            alert('Email and password are required.');
            return;
        }

        const { error } = await supabase.auth.signInWithPassword({
            email: account.email,
            password: account.password
        });

        if (error) {
            alert(error.message);
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    const handleChatSelect = async (user: User) => {
        if (!currentUser?.id) {
            return;
        }

        setActiveChatUser(user);
        setCurrentScreen('activeChat');
        await loadMessages(currentUser.id, user.id, user.name);
    };

    const handleSendMessage = async (text: string) => {
        if (!currentUser?.id || !activeChatUser?.id) return;

        const { data, error } = await supabase
            .from('messages')
            .insert({
                sender_id: currentUser.id,
                receiver_id: activeChatUser.id,
                body: text
            })
            .select('id, sender_id, receiver_id, body, image_url, created_at')
            .single();

        if (error || !data) {
            alert('Failed to send message.');
            return;
        }

        const mapped: Message = {
            id: data.id,
            sender: currentUser.username,
            receiver: activeChatUser.name,
            text: data.body ?? undefined,
            image: data.image_url ?? undefined,
            timestamp: formatTime(data.created_at)
        };

        setMessages((prev) => [...prev, mapped]);
    };

    const handleSendImage = async (file: File) => {
        if (!currentUser?.id || !activeChatUser?.id) return;

        const filePath = `${currentUser.id}/${crypto.randomUUID()}-${file.name}`;
        const { error: uploadError } = await supabase.storage
            .from(storageBucket)
            .upload(filePath, file, { contentType: file.type });

        if (uploadError) {
            alert(uploadError.message);
            return;
        }

        const { data: publicUrl } = supabase.storage.from(storageBucket).getPublicUrl(filePath);
        const { data, error } = await supabase
            .from('messages')
            .insert({
                sender_id: currentUser.id,
                receiver_id: activeChatUser.id,
                image_url: publicUrl.publicUrl
            })
            .select('id, sender_id, receiver_id, body, image_url, created_at')
            .single();

        if (error || !data) {
            alert('Failed to send image.');
            return;
        }

        const mapped: Message = {
            id: data.id,
            sender: currentUser.username,
            receiver: activeChatUser.name,
            text: data.body ?? undefined,
            image: data.image_url ?? undefined,
            timestamp: formatTime(data.created_at)
        };

        setMessages((prev) => [...prev, mapped]);
    };

    const handleSendFriendRequest = async (targetUsername: string) => {
        if (!currentUser?.id) return;

        if (targetUsername === currentUser.username) {
            alert('You cannot add yourself.');
            return;
        }

        const target = await supabase
            .from('profiles')
            .select('id, username')
            .eq('username', targetUsername)
            .single();

        if (target.error || !target.data) {
            alert('User not found.');
            return;
        }

        const alreadyFriends = friends.some((friend) => friend.id === target.data.id);
        if (alreadyFriends) {
            alert('User is already in your friend list.');
            return;
        }

        const { error } = await supabase.from('friend_requests').insert({
            from_user: currentUser.id,
            to_user: target.data.id
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert(`Friend request sent to ${targetUsername}!`);
    };

    const handleAcceptRequest = async (id: string) => {
        if (!currentUser?.id) return;

        const { error } = await supabase.rpc('accept_friend_request', { request_id: id });
        if (error) {
            alert(error.message);
            return;
        }

        await Promise.all([loadFriends(currentUser.id), loadFriendRequests(currentUser.id, currentUser.username)]);
    };

    const handleDeclineRequest = async (id: string) => {
        if (!currentUser?.id) return;

        const { error } = await supabase
            .from('friend_requests')
            .update({ status: 'declined' })
            .eq('id', id);

        if (error) {
            alert(error.message);
            return;
        }

        await loadFriendRequests(currentUser.id, currentUser.username);
    };

    const renderScreen = () => {
        if (loading) {
            return (
                <div className="w-full max-w-md h-full flex items-center justify-center text-white">
                    Loading...
                </div>
            );
        }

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
                        messages={messages}
                        onSendMessage={handleSendMessage}
                        onSendImage={handleSendImage}
                    />
                );
            case 'settings':
                return (
                    <SettingsScreen
                        onNavigate={setCurrentScreen}
                        friendRequests={friendRequests}
                        onAcceptRequest={handleAcceptRequest}
                        onDeclineRequest={handleDeclineRequest}
                        onSendRequest={handleSendFriendRequest}
                        onLogout={handleLogout}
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
