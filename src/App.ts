import { MainPage } from './pages/MainPage';
import type { User, Chat } from './types';

export class App {
  private currentUser: User;
  private chats: Chat[];
  private mainPage: MainPage | null = null;

  constructor() {
    this.currentUser = {
      id: 'user-1',
      name: 'Pedro',
      email: 'pedro@example.com',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro',
    };

    this.chats = [
      {
        id: 'chat-1',
        name: 'Andrew',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew',
        lastMessage: 'Okay, see you then!',
        lastMessageTime: '10:30',
        unreadCount: 0,
        members: [
          this.currentUser,
          {
            id: 'user-2',
            name: 'Andrew',
            email: 'andrew@example.com',
            avatar:
              'https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew',
          },
        ],
        isGroup: false,
      },
      {
        id: 'chat-2',
        name: 'CincCenter',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=CincCenter',
        lastMessage: 'Tu: Superi',
        lastMessageTime: '12:05',
        unreadCount: 0,
        members: [
          this.currentUser,
          {
            id: 'user-3',
            name: 'CincCenter',
            email: 'cinc@example.com',
            avatar:
              'https://api.dicebear.com/7.x/avataaars/svg?seed=CincCenter',
          },
        ],
        isGroup: false,
      },
      {
        id: 'chat-3',
        name: 'Jesus',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jesus',
        lastMessage: 'Venga por aqui una foto para utilizar un botón no hojc...',
        lastMessageTime: '11:15',
        unreadCount: 2,
        members: [
          this.currentUser,
          {
            id: 'user-4',
            name: 'Jesus',
            email: 'jesus@example.com',
            avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jesus',
          },
        ],
        isGroup: false,
      },
      {
        id: 'chat-4',
        name: 'ChatGPT',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ChatGPT',
        lastMessage: 'Tengo las Hunan Interface Guidelines como Material...',
        lastMessageTime: 'Miércoles',
        unreadCount: 0,
        members: [
          this.currentUser,
          {
            id: 'user-5',
            name: 'ChatGPT',
            email: 'chatgpt@example.com',
            avatar:
              'https://api.dicebear.com/7.x/avataaars/svg?seed=ChatGPT',
          },
        ],
        isGroup: false,
      },
      {
        id: 'chat-5',
        name: '1 2 3',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=123',
        lastMessage: 'Millones de Solicitudes pasas diferentes de horas al día en su...',
        lastMessageTime: 'Lunes',
        unreadCount: 0,
        members: [this.currentUser],
        isGroup: true,
      },
      {
        id: 'chat-6',
        name: 'Design Destroyer',
        avatar:
          'https://api.dicebear.com/7.x/avataaars/svg?seed=DesignDestroyer',
        lastMessage: 'En 2024, el artista Don Bellram comenzó a respaldar...',
        lastMessageTime: 'Lunes',
        unreadCount: 0,
        members: [this.currentUser],
        isGroup: true,
      },
      {
        id: 'chat-7',
        name: 'Day',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Day',
        lastMessage: 'Se encargara tanto con el trabajo del cursado que olvido...',
        lastMessageTime: '1 Mayo 2025',
        unreadCount: 0,
        members: [this.currentUser],
        isGroup: false,
      },
      {
        id: 'chat-8',
        name: 'Jose',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jose',
        lastMessage: 'Puede ser hoy o mañana por la',
        lastMessageTime: '12 Abril 2025',
        unreadCount: 0,
        members: [this.currentUser],
        isGroup: false,
      },
    ];
  }

  public init(): void {
    const appElement = document.getElementById('app');
    if (!appElement) {
      console.error('App container not found');
      return;
    }

    this.mainPage = new MainPage({
      chats: this.chats,
      currentUser: this.currentUser,
    });

    const mainPageElement = this.mainPage.getElement();
    if (mainPageElement) {
      appElement.appendChild(mainPageElement);
    }
  }
}
