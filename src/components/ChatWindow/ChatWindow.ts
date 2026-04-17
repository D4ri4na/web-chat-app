import { Block } from '../Block';
import type { BlockProps } from '../Block';
import type { Chat, Message, User } from '../../types';
import template from './ChatWindow.hbs?raw';
import './ChatWindow.scss';

interface ChatWindowProps extends BlockProps {
  chat: Chat | null;
  messages: Message[];
  currentUser: User;
  onSendMessage: (text: string) => void;
  onDeleteChat?: () => void;
  onAddUser?: () => void;
  onManageUsers?: () => void;
}

export class ChatWindow extends Block {
  constructor(props: ChatWindowProps) {
    super(props);
  }

  protected getTemplate(): string {
    return template;
  }

  protected componentDidMount(): void {
    this.attachEventListeners();
    this.scrollToBottom();
  }

  protected componentDidUpdate(): void {
    this.attachEventListeners();
    this.scrollToBottom();
  }

  private attachEventListeners(): void {
    if (!this.element) {
      return;
    }

    const props = this.props as ChatWindowProps;
    // Enviar mensaje
    const form = this.element.querySelector('.message-input__form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const textarea = form.querySelector(
          '.message-input__textarea'
        ) as HTMLTextAreaElement;
        if (textarea && textarea.value.trim()) {
          props.onSendMessage(textarea.value.trim());
          textarea.value = '';
          textarea.focus();
        }
      });
    }

    // Botones de acción
    const actionButtons = this.element.querySelectorAll(
      '.chat-window__action-btn'
    );
    actionButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const action = (e.target as HTMLElement).getAttribute('data-action');
        this.handleAction(action);
      });
    });

    // Modal menu
    const menuItems = this.element.querySelectorAll('[data-action]');
    menuItems.forEach((item) => {
      if (
        item.getAttribute('data-action') === 'close-menu' ||
        item.getAttribute('data-action') === 'add-user' ||
        item.getAttribute('data-action') === 'manage-users' ||
        item.getAttribute('data-action') === 'delete-chat'
      ) {
        item.addEventListener('click', (e) => {
          e.preventDefault();
          const action = item.getAttribute('data-action');
          this.handleModalAction(action);
        });
      }
    });
  }

  private handleAction(action: string | null): void {
    if (action === 'menu') {
      const modal = this.element?.querySelector(
        '[data-modal="chat-menu"]'
      ) as HTMLElement;
      if (modal) {
        modal.classList.toggle('modal--hidden');
      }
    } else if (action === 'info') {
      console.log('Show info');
    } else if (action === 'video') {
      console.log('Start call');
    }
  }

  private handleModalAction(action: string | null): void {
    const props = this.props as ChatWindowProps;
    if (action === 'close-menu') {
      const modal = this.element?.querySelector(
        '[data-modal="chat-menu"]'
      ) as HTMLElement;
      if (modal) {
        modal.classList.add('modal--hidden');
      }
    } else if (action === 'add-user' && props.onAddUser) {
      props.onAddUser();
    } else if (action === 'manage-users' && props.onManageUsers) {
      props.onManageUsers();
    } else if (action === 'delete-chat' && props.onDeleteChat) {
      if (confirm('¿Estás seguro de que deseas eliminar este chat?')) {
        props.onDeleteChat();
      }
    }
  }

  private scrollToBottom(): void {
    const messagesContainer = this.element?.querySelector(
      '.chat-window__messages'
    ) as HTMLElement;
    if (messagesContainer) {
      setTimeout(() => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
      }, 0);
    }
  }

  public addMessage(message: Message): void {
    const props = this.props as ChatWindowProps;
    const messages = [...props.messages, message];
    this.setProps({ messages });
  }

  public setChat(chat: Chat): void {
    this.setProps({ chat, messages: [] });
  }
}
