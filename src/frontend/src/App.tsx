import { useState, useEffect, useRef } from 'react';
import { MessageBubble } from './components/chat/MessageBubble';
import { AppBar } from './components/layout/AppBar';
import { Input } from './components/ui/input';
import { Button } from './components/ui/button';
import { Send } from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { loadMessages, saveMessage, clearAllMessages } from './lib/privacyVault';
import { isValidQuery } from './lib/safetyFilter';
import { fetchWikipediaSummary } from './lib/wikipediaSummary';
import type { ChatMessage } from './types/chat';

function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const autoDeleteTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Load messages from local storage on mount
  useEffect(() => {
    const storedMessages = loadMessages();
    setMessages(storedMessages);
  }, []);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Clear any pending auto-delete timer on unmount
  useEffect(() => {
    return () => {
      if (autoDeleteTimerRef.current) {
        clearTimeout(autoDeleteTimerRef.current);
      }
    };
  }, []);

  const handleSendMessage = async () => {
    const input = inputValue.trim();
    if (!input || isProcessing) return;

    // Safety filter check
    if (!isValidQuery(input)) {
      setInputValue('');
      toast.error('Safety Alert: Question deleted automatically.', {
        duration: 4000,
        style: {
          background: 'oklch(0.577 0.245 27.325)',
          color: 'white',
        },
      });
      return;
    }

    setIsProcessing(true);

    // Add user message immediately
    const userMessage: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      text: input,
    };

    saveMessage(userMessage);
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Fetch Wikipedia summary
    const result = await fetchWikipediaSummary(input);

    const aiMessage: ChatMessage = {
      id: Date.now() + 1,
      sender: 'ai',
      text: result.text,
    };

    saveMessage(aiMessage);
    setMessages((prev) => [...prev, aiMessage]);
    setIsProcessing(false);

    // Auto-delete all messages after 2 minutes
    if (autoDeleteTimerRef.current) {
      clearTimeout(autoDeleteTimerRef.current);
    }

    autoDeleteTimerRef.current = setTimeout(() => {
      clearAllMessages();
      setMessages([]);
      toast.info('Privacy: Chat history wiped from storage.', {
        duration: 3000,
      });
    }, 120000); // 2 minutes = 120000ms
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen flex-col bg-chat">
      <Toaster position="top-center" />
      <AppBar />
      
      <main className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-4xl">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <img 
                  src="/assets/generated/lexichat-logo.dim_512x512.png" 
                  alt="LexiChat" 
                  className="mx-auto mb-4 h-24 w-24 opacity-50"
                />
                <p className="text-muted-foreground">
                  Start a conversation...
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </main>

      <div className="border-t border-border bg-white px-4 py-3">
        <div className="mx-auto flex max-w-4xl items-center gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type any question..."
            disabled={isProcessing}
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            disabled={isProcessing || !inputValue.trim()}
            size="icon"
            className="bg-lexichat-primary hover:bg-lexichat-primary/90"
          >
            <Send className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
