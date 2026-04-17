export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status?: 'online' | 'offline';
}

export interface Chat {
  id: string;
  name: string;
  avatar?: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount?: number;
  members?: User[];
  isGroup?: boolean;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
  isRead?: boolean;
}

export interface ChatListProps {
  chats: Chat[];
  onSelectChat: (chatId: string) => void;
  selectedChatId?: string;
}

export interface ChatWindowProps {
  chat: Chat | null;
  messages: Message[];
  currentUser: User;
  onSendMessage: (text: string) => void;
  onDeleteChat?: () => void;
  onAddUser?: () => void;
  onManageUsers?: () => void;
}

export interface MessageInputProps {
  onSendMessage: (text: string) => void;
}

export interface HeaderProps {
  title: string;
  onMenuClick?: () => void;
}

export interface UserMenuProps {
  user: User;
  onLogout: () => void;
  onProfile: () => void;
}
