import { Block } from '../Block';
import type { BlockProps } from '../Block';
import template from './Header.hbs?raw';
import './Header.scss';

interface HeaderProps extends BlockProps {
  title: string;
  onMenuClick?: () => void;
}

export class Header extends Block {
  constructor(props: HeaderProps) {
    console.log('Header constructor called with props:', props);
    super(props);
    console.log('Header props after super:', this.props);
  }

  protected getTemplate(): string {
    return template;
  }

  protected componentDidMount(): void {
    console.log('Header.componentDidMount - this.props:', this.props);
    this.attachEventListeners();
  }

  protected componentDidUpdate(): void {
    this.attachEventListeners();
  }

  private attachEventListeners(): void {
    if (!this.element) {
      return;
    }

    const props = this.props as HeaderProps;
    const menuBtn = this.element.querySelector('[data-action="toggle-menu"]');
    if (menuBtn && props.onMenuClick) {
      menuBtn.addEventListener('click', () => {
        props.onMenuClick!();
      });
    }
  }
}
