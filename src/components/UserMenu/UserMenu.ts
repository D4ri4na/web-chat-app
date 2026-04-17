import { Block } from '../Block';
import type { BlockProps } from '../Block';
import type { User } from '../../types';
import template from './UserMenu.hbs?raw';
import './UserMenu.scss';

interface UserMenuProps extends BlockProps {
  user: User;
  onLogout: () => void;
  onProfile: () => void;
  onSettings?: () => void;
}

export class UserMenu extends Block {
  constructor(props: UserMenuProps) {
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

    // Toggle dropdown
    const trigger = this.element.querySelector('.user-menu__trigger');
    const dropdown = this.element.querySelector('.user-menu__dropdown');

    if (trigger && dropdown) {
      trigger.addEventListener('click', () => {
        dropdown.classList.toggle('user-menu__dropdown--hidden');
      });

      // Close dropdown when clicking outside
      document.addEventListener('click', (e) => {
        if (!this.element?.contains(e.target as Node)) {
          dropdown.classList.add('user-menu__dropdown--hidden');
        }
      });
    }

    // Menu items
    const profileBtn = this.element.querySelector('[data-action="profile"]');
    const logoutBtn = this.element.querySelector('[data-action="logout"]');
    const settingsBtn = this.element.querySelector('[data-action="settings"]');

    const props = this.props as UserMenuProps;
    if (profileBtn) {
      profileBtn.addEventListener('click', (e) => {
        e.preventDefault();
        props.onProfile();
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        props.onLogout();
      });
    }

    if (settingsBtn && props.onSettings) {
      settingsBtn.addEventListener('click', (e) => {
        e.preventDefault();
        props.onSettings!();
      });
    }
  }

  public toggleDropdown(): void {
    const dropdown = this.element?.querySelector('.user-menu__dropdown');
    if (dropdown) {
      dropdown.classList.toggle('user-menu__dropdown--hidden');
    }
  }

  public closeDropdown(): void {
    const dropdown = this.element?.querySelector('.user-menu__dropdown');
    if (dropdown) {
      dropdown.classList.add('user-menu__dropdown--hidden');
    }
  }
}
