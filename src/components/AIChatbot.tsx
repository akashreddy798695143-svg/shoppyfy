import { useState } from 'react';
import { Bot, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot'; content: string }[]>([
    { role: 'bot', content: 'Hi! I am your ShopSphere AI shopping assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const send = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user' as const, content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', content: data.reply }]);
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { role: 'bot', content: 'Sorry, I am having trouble connecting.' }]);
    }
  };

  if (!isOpen) return (
    <Button className="fixed bottom-4 right-4 rounded-full w-14 h-14" onClick={() => setIsOpen(true)}>
        <Bot />
    </Button>
  );

  return (
    <div className="fixed bottom-4 right-4 w-96 bg-white rounded-2xl shadow-2xl border flex flex-col h-[500px]">
      <div className="p-4 border-b flex justify-between items-center bg-indigo-600 text-white rounded-t-2xl">
        <h3 className="font-bold flex items-center"><Bot className="mr-2"/> Shopping Assistant</h3>
        <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}><X/></Button>
      </div>
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((m, i) => (
            <div key={i} className={`p-3 rounded-lg ${m.role === 'user' ? 'bg-indigo-100 ml-auto' : 'bg-gray-100'} w-fit max-w-[80%]`}>
                {m.content}
            </div>
        ))}
      </div>
      <div className="p-4 border-t flex gap-2">
        <Input value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && send()} />
        <Button onClick={send}><Send /></Button>
      </div>
    </div>
  );
};
