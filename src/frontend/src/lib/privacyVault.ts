import type { ChatMessage } from '@/types/chat';

const STORAGE_KEY = 'lexichat_privacy_vault';

export function loadMessages(): ChatMessage[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as ChatMessage[];
  } catch (error) {
    console.error('Failed to load messages:', error);
    return [];
  }
}

export function saveMessage(message: ChatMessage): void {
  try {
    const messages = loadMessages();
    messages.push(message);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.error('Failed to save message:', error);
  }
}

export function clearAllMessages(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear messages:', error);
  }
}
