import { Block } from '../Block';
import type { BlockProps } from '../Block';
import type { Chat } from '../../types';
import template from './ChatList.hbs?raw';
import './ChatList.scss';

interface ChatListProps extends BlockProps {
  chats: Chat[];
  onSelectChat: (chatId: string) => void;
  selectedChatId?: string;
  onSearch?: (query: string) => void;
}

export class ChatList extends Block {
  constructor(props: ChatListProps) {
    super(props);
  }

  protected getTemplate(): string {
    return template;
  }

  protected componentDidMount(): void {
    this.attachEventListeners();
  }

  protected componentDidUpdate(): void {
    this.attachEventListeners();
  }

  private attachEventListeners(): void {
    if (!this.element) {
      return;
    }

    const props = this.props as ChatListProps;
    // Buscar en la lista de chats
    const searchInput = this.element.querySelector(
      '.chat-list__input'
    ) as HTMLInputElement;
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = (e.target as HTMLInputElement).value;
        if (props.onSearch) {
          props.onSearch(query);
        }
      });
    }

    // Seleccionar chat
    const chatItems = this.element.querySelectorAll('.chat-list__item');
    chatItems.forEach((item) => {
      item.addEventListener('click', () => {
        const chatId = item.getAttribute('data-chat-id');
        if (chatId && props.onSelectChat) {
          props.onSelectChat(chatId);
        }
      });
    });
  }

  public setChats(chats: Chat[]): void {
    this.setProps({ chats });
  }

  public setSelectedChatId(chatId: string): void {
    this.setProps({ selectedChatId: chatId });
  }
}
