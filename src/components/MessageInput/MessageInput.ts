import { Block } from '../Block';
import type { BlockProps } from '../Block';
import template from './MessageInput.hbs?raw';
import './MessageInput.scss';

interface MessageInputProps extends BlockProps {
  onSendMessage: (text: string) => void;
}

export class MessageInput extends Block {
  constructor(props: MessageInputProps) {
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

    const props = this.props as MessageInputProps;
    const form = this.element.querySelector('.message-input__form');
    const textarea = this.element.querySelector(
      '.message-input__textarea'
    ) as HTMLTextAreaElement;

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (textarea && textarea.value.trim()) {
          props.onSendMessage(textarea.value.trim());
          textarea.value = '';
          textarea.focus();
        }
      });
    }

    // Auto-resize textarea
    if (textarea) {
      textarea.addEventListener('input', () => {
        textarea.style.height = 'auto';
        textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
      });
    }
  }

  public focus(): void {
    const textarea = this.element?.querySelector(
      '.message-input__textarea'
    ) as HTMLTextAreaElement;
    if (textarea) {
      textarea.focus();
    }
  }

  public clear(): void {
    const textarea = this.element?.querySelector(
      '.message-input__textarea'
    ) as HTMLTextAreaElement;
    if (textarea) {
      textarea.value = '';
      textarea.style.height = 'auto';
    }
  }
}
