import { useState } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hi! I am your AI Supply Chain Assistant. How can I optimize your logistics today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    
    // Simulate AI response
    setTimeout(() => {
      let reply = "I'm analyzing the global supply chain data...";
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes('fast') || lowerInput.includes('air')) {
        reply = "Air freight is currently operating at 92% capacity. Expect standard 2-4 day delivery for priority routes.";
      } else if (lowerInput.includes('price') || lowerInput.includes('cost')) {
        reply = "I recommend our standard cargo ship routing for optimal cost-efficiency. It can save you up to 70% compared to air freight.";
      } else if (lowerInput.includes('track') || lowerInput.includes('where')) {
        reply = "You can track active shipments by navigating to the Live Tracking page via your Active Orders.";
      } else {
        reply = "Based on my predictive models, I can help you select the optimal machinery and routing for your business. Let me know if you need specific recommendations!";
      }
      
      setMessages([...newMessages, { role: 'ai', content: reply }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        className="btn btn-accent"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          padding: '0',
          boxShadow: '0 8px 32px rgba(16, 185, 129, 0.5)',
          zIndex: 1000
        }}
        onClick={() => setIsOpen(true)}
      >
        <MessageSquare size={28} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="glass-panel animate-fade-in"
          style={{
            position: 'fixed',
            bottom: '6rem',
            right: '2rem',
            width: '350px',
            height: '500px',
            display: 'flex',
            flexDirection: 'column',
            zIndex: 1000,
            overflow: 'hidden'
          }}
        >
          <div style={{ background: 'var(--accent)', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="flex items-center gap-2 font-bold"><Bot size={20} /> AI Assistant</div>
            <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
              <X size={20} />
            </button>
          </div>
          
          <div style={{ flexGrow: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{ 
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                background: msg.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                borderBottomRightRadius: msg.role === 'user' ? '2px' : '12px',
                borderBottomLeftRadius: msg.role === 'ai' ? '2px' : '12px',
                maxWidth: '85%',
                fontSize: '0.9rem'
              }}>
                {msg.content}
              </div>
            ))}
          </div>
          
          <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}>
            <input 
              type="text" 
              className="input-control" 
              style={{ flexGrow: 1, marginBottom: 0 }}
              placeholder="Ask me anything..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
            />
            <button className="btn btn-primary" style={{ padding: '0 1rem' }} onClick={handleSend}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
