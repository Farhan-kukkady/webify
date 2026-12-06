import {
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  signal,
  afterNextRender,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ChatService, ApiChatMessage } from '../../core/services/chat.service';

interface MessageSegment {
  type: 'text' | 'bold' | 'url' | 'route';
  value: string;
  label: string;
}

interface UiChatMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  segments: MessageSegment[];
  timestamp: string;
  isError?: boolean;
}

const WELCOME_TEXT =
  "Hi! I'm **Nova**, Webify & Co's AI assistant. Whether you're looking to build a website, launch an e-commerce store, explore **Webify Signature**, or add AI tools — tell me what you're planning!";

const ROUTE_LABELS: Record<string, string> = {
  '/work': 'View Our Work',
  '/products': 'Explore Webify Signature',
  '/pricing': 'See Packages & FAQ',
  '/contact': 'Get a Free Quote',
};

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css',
})
export class ChatbotComponent {
  @ViewChild('messagesContainer') messagesContainer?: ElementRef<HTMLDivElement>;
  @ViewChild('messageInput') messageInput?: ElementRef<HTMLTextAreaElement>;

  isOpen = signal(false);
  isLoading = signal(false);
  userInput = signal('');
  messages = signal<UiChatMessage[]>([this.createMessage('assistant', WELCOME_TEXT)]);

  readonly quickPrompts = [
    'What services do you offer?',
    'Show me your recent work',
    'Tell me about Webify Signature',
    'How do I get a quote?',
  ];

  private nextId = 2;

  constructor(
    private chatService: ChatService,
    private router: Router,
  ) {
    afterNextRender(() => {
      this.scrollToBottom();
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.isOpen()) {
      this.closeChat();
    }
  }

  toggleChat(): void {
    if (this.isOpen()) {
      this.closeChat();
    } else {
      this.openChat();
    }
  }

  openChat(): void {
    this.isOpen.set(true);
    setTimeout(() => {
      this.scrollToBottom();
      if (window.innerWidth >= 640) {
        this.messageInput?.nativeElement?.focus();
      }
    }, 60);
  }

  closeChat(): void {
    this.isOpen.set(false);
  }

  resetChat(): void {
    this.isLoading.set(false);
    this.userInput.set('');
    this.messages.set([this.createMessage('assistant', WELCOME_TEXT)]);
    setTimeout(() => this.scrollToBottom(), 40);
  }

  sendQuickPrompt(prompt: string): void {
    if (this.isLoading()) return;
    this.userInput.set(prompt);
    this.sendMessage();
  }

  onInputKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  sendMessage(): void {
    const trimmed = this.userInput().trim();
    if (!trimmed || this.isLoading()) return;

    const userMsg = this.createMessage('user', trimmed);
    const updatedMessages = [...this.messages(), userMsg];
    this.messages.set(updatedMessages);
    this.userInput.set('');
    this.isLoading.set(true);
    this.scrollToBottomSoon();

    // Reset textarea height after clearing
    if (this.messageInput?.nativeElement) {
      this.messageInput.nativeElement.style.height = 'auto';
    }

    const payload: ApiChatMessage[] = updatedMessages
      .filter((m) => !m.isError)
      .map((m) => ({ role: m.role, text: m.text }));

    this.chatService.sendMessage(payload).subscribe({
      next: (res) => {
        const botMsg = this.createMessage('assistant', res.reply);
        this.messages.update((prev) => [...prev, botMsg]);
        this.isLoading.set(false);
        this.scrollToBottomSoon();
      },
      error: (err: Error) => {
        const errMsg = this.createMessage('assistant', err.message, true);
        this.messages.update((prev) => [...prev, errMsg]);
        this.isLoading.set(false);
        this.scrollToBottomSoon();
      },
    });
  }

  navigateToRoute(route: string): void {
    this.router.navigate([route]);
    if (window.innerWidth < 640) {
      this.closeChat();
    }
  }

  autoResize(textarea: HTMLTextAreaElement): void {
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 110)}px`;
  }

  get showQuickPrompts(): boolean {
    return this.messages().length <= 1 && !this.isLoading();
  }

  private createMessage(
    role: 'user' | 'assistant',
    text: string,
    isError = false,
  ): UiChatMessage {
    return {
      id: this.nextId++,
      role,
      text,
      segments: this.parseSegments(text),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isError,
    };
  }

  private parseSegments(text: string): MessageSegment[] {
    // Matches **bold**, https://... URLs, or internal routes (/work, /products, /pricing, /contact)
    const tokenRegex =
      /(\*\*[^*]+\*\*|https?:\/\/[^\s)<>,"']+|(?<=^|[\s(])\/(?:work|products|pricing|contact)\b)/g;

    const segments: MessageSegment[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        segments.push({
          type: 'text',
          value: text.slice(lastIndex, match.index),
          label: '',
        });
      }

      const token = match[0];
      if (token.startsWith('**') && token.endsWith('**')) {
        segments.push({
          type: 'bold',
          value: token.slice(2, -2),
          label: token.slice(2, -2),
        });
      } else if (token.startsWith('http')) {
        const cleanUrl = token.replace(/[.,!?;:]+$/, '');
        const trailing = token.slice(cleanUrl.length);
        segments.push({
          type: 'url',
          value: cleanUrl,
          label: cleanUrl.replace(/^https?:\/\/(www\.)?/, ''),
        });
        if (trailing) {
          segments.push({ type: 'text', value: trailing, label: '' });
        }
      } else {
        segments.push({
          type: 'route',
          value: token,
          label: ROUTE_LABELS[token] || token,
        });
      }

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      segments.push({
        type: 'text',
        value: text.slice(lastIndex),
        label: '',
      });
    }

    return segments;
  }

  private scrollToBottomSoon(): void {
    setTimeout(() => this.scrollToBottom(), 40);
  }

  private scrollToBottom(): void {
    const el = this.messagesContainer?.nativeElement;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }
}
