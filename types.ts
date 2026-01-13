export type Screen = 'login' | 'register' | 'chatList' | 'activeChat' | 'settings';

export interface User {
    id: string;
    name: string;
    avatar: string;
    status?: string;
    lastMessage?: string;
    lastMessageTime?: string;
    isGroup?: boolean;
    attachment?: string;
}

export interface Message {
    id: string;
    sender: string;
    receiver: string;
    text?: string;
    image?: string;
    timestamp: string;
}

export interface FriendRequest {
    id: string;
    from: string; // Username of sender
    to: string;   // Username of receiver
    name: string; // Display name (usually sender)
    avatarLetter: string;
    status: string;
}

export interface Account {
    id?: string;
    username: string;
    email?: string;
    password?: string;
}
