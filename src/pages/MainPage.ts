import { Block, type BlockProps } from '../components/Block';
import { ChatList } from '../components/ChatList/ChatList';
import { ChatWindow } from '../components/ChatWindow/ChatWindow';
import { Header } from '../components/Header/Header';
import type { Chat, Message, User } from '../types';
import template from './MainPage.hbs?raw';
import './MainPage.scss';

interface MainPageProps extends BlockProps {
  chats: Chat[];
  currentUser: User;
}

export class MainPage extends Block {
  declare protected props: MainPageProps;
  private chatList: ChatList | null = null;
  private chatWindow: ChatWindow | null = null;
  private header: Header | null = null;
  private selectedChatId: string | null = null;
  private mockMessages: Map<string, Message[]> = new Map();

  constructor(props: MainPageProps) {
    super(props);
    this.initializeMockData();
  }

  protected getTemplate(): string {
    return template;
  }

  protected componentDidMount(): void {
    this.renderSubcomponents();
  }

  private initializeMockData(): void {
    // Mensajes de prueba por chat
    this.mockMessages.set('chat-1', [
      {
        id: '1',
        chatId: 'chat-1',
        senderId: 'user-2',
        text: '¡Hola! ¿Cómo estás?',
        timestamp: '10:30',
      },
      {
        id: '2',
        chatId: 'chat-1',
        senderId: 'user-1',
        text: 'Bien, ¿y tú?',
        timestamp: '10:31',
      },
      {
        id: '3',
        chatId: 'chat-1',
        senderId: 'user-2',
        text: 'Excelente, gracias por preguntar',
        timestamp: '10:32',
      },
    ]);

    this.mockMessages.set('chat-2', [
      {
        id: '1',
        chatId: 'chat-2',
        senderId: 'user-1',
        text: 'Hola Centro',
        timestamp: '14:45',
      },
      {
        id: '2',
        chatId: 'chat-2',
        senderId: 'user-3',
        text: 'Hola equipo',
        timestamp: '14:46',
      },
    ]);

    this.mockMessages.set('chat-3', [
      {
        id: '1',
        chatId: 'chat-3',
        senderId: 'user-1',
        text: 'Vamos a conversar',
        timestamp: '09:15',
      },
    ]);
  }

  private renderSubcomponents(): void {
    if (!this.element) {
      return;
    }

    // Renderizar ChatList
    const chatListContainer = this.element.querySelector('#chat-list');
    if (chatListContainer) {
      this.chatList = new ChatList({
        chats: this.props.chats,
        selectedChatId: this.selectedChatId || undefined,
        onSelectChat: (chatId: string) => this.selectChat(chatId),
        onSearch: (query: string) => this.searchChats(query),
      });

      const chatListElement = this.chatList.getElement();
      if (chatListElement) {
        chatListContainer.appendChild(chatListElement);
      }
    }

    // Renderizar Header
    const headerContainer = this.element.querySelector('#header');
    if (headerContainer) {
      console.log('Creating Header with props');
      this.header = new Header({
        title: 'Chat Messenger',
        onMenuClick: () => console.log('Menu clicked'),
      });
      console.log('Header created:', this.header);

      const headerElement = this.header.getElement();
      console.log('Header element:', headerElement);
      if (headerElement) {
        headerContainer.appendChild(headerElement);
      }
    }

    // Renderizar ChatWindow
    const chatWindowContainer = this.element.querySelector('#chat-window');
    if (chatWindowContainer) {
      const selectedChat = this.selectedChatId
        ? this.props.chats.find((c) => c.id === this.selectedChatId)
        : null;

      this.chatWindow = new ChatWindow({
        chat: selectedChat || null,
        messages: selectedChat
          ? this.mockMessages.get(selectedChat.id) || []
          : [],
        currentUser: this.props.currentUser,
        onSendMessage: (text: string) => this.handleSendMessage(text),
        onDeleteChat: () => this.handleDeleteChat(),
        onAddUser: () => this.handleAddUser(),
        onManageUsers: () => this.handleManageUsers(),
      });

      const chatWindowElement = this.chatWindow.getElement();
      if (chatWindowElement) {
        chatWindowContainer.appendChild(chatWindowElement);
      }
    }
  }

  private selectChat(chatId: string): void {
    this.selectedChatId = chatId;

    const selectedChat = this.props.chats.find((c) => c.id === chatId);
    const messages = this.mockMessages.get(chatId) || [];

    if (this.chatWindow && selectedChat) {
      this.chatWindow.setProps({
        chat: selectedChat,
        messages,
      });
    }

    if (this.chatList) {
      this.chatList.setSelectedChatId(chatId);
    }
  }

  private handleSendMessage(text: string): void {
    if (!this.selectedChatId || !this.chatWindow) {
      return;
    }

    const newMessage: Message = {
      id: Date.now().toString(),
      chatId: this.selectedChatId,
      senderId: this.props.currentUser.id,
      text,
      timestamp: new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const messages = this.mockMessages.get(this.selectedChatId) || [];
    messages.push(newMessage);
    this.mockMessages.set(this.selectedChatId, messages);

    this.chatWindow.addMessage(newMessage);
  }

  private handleDeleteChat(): void {
    if (!this.selectedChatId) {
      return;
    }

    const index = this.props.chats.findIndex(
      (c) => c.id === this.selectedChatId
    );
    if (index > -1) {
      this.props.chats.splice(index, 1);
      this.selectedChatId = null;

      if (this.chatList) {
        this.chatList.setChats(this.props.chats);
      }

      if (this.chatWindow) {
        this.chatWindow.setProps({
          chat: null,
          messages: [],
        });
      }
    }
  }

  private handleAddUser(): void {
    console.log('Add user to chat');
    alert('Esta funcionalidad será implementada en los próximos sprints');
  }

  private handleManageUsers(): void {
    console.log('Manage users');
    alert('Esta funcionalidad será implementada en los próximos sprints');
  }

  private searchChats(query: string): void {
    if (!query.trim()) {
      if (this.chatList) {
        this.chatList.setChats(this.props.chats);
      }
      return;
    }

    const filtered = this.props.chats.filter((chat) =>
      chat.name.toLowerCase().includes(query.toLowerCase())
    );

    if (this.chatList) {
      this.chatList.setChats(filtered);
    }
  }
}
