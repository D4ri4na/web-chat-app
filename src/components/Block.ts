import Handlebars from 'handlebars';

export interface BlockProps {
  [key: string]: unknown;
}

export interface BlockEventMap {
  [key: string]: (data?: unknown) => void;
}

export abstract class Block {
  protected props: BlockProps;
  protected element: HTMLElement | null = null;
  protected children: Block[] = [];
  protected events: Map<string, BlockEventMap> = new Map();
  protected template: string = '';

  constructor(props: BlockProps = {}) {
    this.props = props;
    this.init();
  }

  protected init(): void {
    // Puede ser sobrescrito en subclases
  }

  protected abstract getTemplate(): string;

  public setProps(newProps: Partial<BlockProps>): void {
    const oldProps = { ...this.props };
    this.props = { ...this.props, ...newProps };

    if (this.propsEqual(oldProps, this.props)) {
      return;
    }

    this.componentDidUpdate(oldProps, this.props);
  }

  protected propsEqual(
    oldProps: BlockProps,
    newProps: BlockProps
  ): boolean {
    return JSON.stringify(oldProps) === JSON.stringify(newProps);
  }

  protected componentDidMount(): void {
    // Puede ser sobrescrito en subclases
  }

  protected componentDidUpdate(
    _oldProps?: BlockProps,
    _newProps?: BlockProps
  ): void {
    // Puede ser sobrescrito en subclases
    this.render();
  }

  protected render(): void {
    const fragment = this.compile();
    const newElement = fragment.firstElementChild as HTMLElement;

    if (newElement) {
      if (this.element) {
        this.element.replaceWith(newElement);
      }
      this.element = newElement;
      this.attachEvents();
    }
  }

  protected compile(): DocumentFragment {
    const template = this.getTemplate();
    const compiledTemplate = Handlebars.compile(template);
    const html = compiledTemplate(this.props);
    const div = document.createElement('div');
    div.innerHTML = html;
    const fragment = document.createDocumentFragment();
    if (div.firstElementChild) {
      fragment.appendChild(div.firstElementChild);
    }
    return fragment;
  }

  protected attachEvents(): void {
    if (!this.element) {
      return;
    }

    this.events.forEach((handlers, selector) => {
      const elements = this.element!.querySelectorAll(selector);
      elements.forEach((el) => {
        Object.entries(handlers).forEach(([event, handler]) => {
          el.addEventListener(event, handler as EventListener);
        });
      });
    });
  }

  protected on(
    selector: string,
    event: string,
    handler: (e?: Event) => void
  ): void {
    if (!this.events.has(selector)) {
      this.events.set(selector, {});
    }

    const handlers = this.events.get(selector)!;
    handlers[event] = handler as any;
  }

  public getElement(): HTMLElement | null {
    if (!this.element) {
      this.element = this.compile().firstElementChild as HTMLElement;
      this.componentDidMount();
      this.attachEvents();
    }
    return this.element;
  }

  protected addChild(child: Block): void {
    this.children.push(child);
  }

  protected removeChild(child: Block): void {
    this.children = this.children.filter((c) => c !== child);
  }

  public destroy(): void {
    if (this.element) {
      this.element.remove();
    }

    this.events.clear();
    this.children.forEach((child) => child.destroy());
    this.children = [];
    this.element = null;
  }
}
