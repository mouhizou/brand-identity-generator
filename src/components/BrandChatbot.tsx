import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  X, 
  Trash2, 
  Bot, 
  User, 
  Sliders, 
  Lightbulb, 
  Minimize2,
  Maximize2,
  Check,
  Copy
} from 'lucide-react';
import { BrandBible, ChatMessage, GeminiChatModel } from '../types';

interface BrandChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  brand: BrandBible;
}

export const BrandChatbot: React.FC<BrandChatbotProps> = ({
  isOpen,
  onClose,
  brand,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'model',
      content: `Hello! I'm your **Executive Brand Strategist & Creative Director**. I've reviewed the identity system for **${brand.companyName}** (${brand.voice.archetype.primary}). How can I assist with campaign strategy, packaging copy, or tone refinement today?`,
      timestamp: Date.now(),
      modelUsed: 'gemini-3.5-flash',
      suggestedActions: [
        'Draft 3 launch campaign slogans',
        'Suggest 5 packaging copy lines',
        'Refine tagline for younger audience',
        'Analyze color palette psychology'
      ],
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [selectedModel, setSelectedModel] = useState<GeminiChatModel>('gemini-3.5-flash');
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isSending) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: query.trim(),
      timestamp: Date.now(),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputMessage('');
    setIsSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
          brandContext: brand,
          model: selectedModel,
        }),
      });

      const data = await res.json();
      if (data.success && data.reply) {
        const botMsg: ChatMessage = {
          id: `bot-${Date.now()}`,
          role: 'model',
          content: data.reply,
          timestamp: Date.now(),
          modelUsed: data.modelUsed || selectedModel,
          suggestedActions: data.suggestedActions || [],
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        content: `Sorry, I encountered an issue connecting with the model (${err.message || 'Network error'}). Please try again.`,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsSending(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        role: 'model',
        content: `Chat history cleared. I'm ready to continue consulting on **${brand.companyName}**. What would you like to explore next?`,
        timestamp: Date.now(),
        modelUsed: selectedModel,
        suggestedActions: [
          'Generate 5 campaign slogans',
          'Write a launch press release',
          'Suggest packaging copy'
        ]
      },
    ]);
  };

  const handleCopyMessage = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const renderFormattedContent = (content: string) => {
    const lines = content.split('\n');
    return (
      <div className="space-y-1.5 leading-relaxed text-xs">
        {lines.map((line, idx) => {
          if (!line.trim()) return <div key={idx} className="h-1" />;
          
          const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

          if (line.startsWith('### ') || line.startsWith('## ')) {
            return (
              <h4 
                key={idx} 
                className="font-bold text-white text-xs font-mono uppercase mt-2 mb-1 text-[#D4AF37]"
                dangerouslySetInnerHTML={{ __html: formattedLine.replace(/^###?\s+/, '') }}
              />
            );
          }
          if (line.startsWith('- ') || line.startsWith('• ') || line.startsWith('* ')) {
            return (
              <div key={idx} className="flex items-start gap-1.5 pl-1 text-[#E5E5E7]">
                <span className="text-[#D4AF37] font-mono">•</span>
                <span dangerouslySetInnerHTML={{ __html: formattedLine.replace(/^[-•*]\s+/, '') }} />
              </div>
            );
          }
          if (/^\d+\.\s/.test(line)) {
            return (
              <div key={idx} className="flex items-start gap-1.5 pl-1 text-[#E5E5E7]">
                <span className="font-mono text-[#D4AF37]">{line.match(/^\d+\./)?.[0]}</span>
                <span dangerouslySetInnerHTML={{ __html: formattedLine.replace(/^\d+\.\s+/, '') }} />
              </div>
            );
          }
          return (
            <p key={idx} className="text-[#E5E5E7]" dangerouslySetInnerHTML={{ __html: formattedLine }} />
          );
        })}
      </div>
    );
  };

  return (
    <div className={`fixed z-50 transition-all duration-300 ${
      isExpanded 
        ? 'inset-4 sm:inset-10 flex flex-col' 
        : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-full max-w-md h-[600px] flex flex-col'
    }`}>
      {/* Container Card */}
      <div className="flex flex-col h-full w-full border border-[#2D2D30] bg-[#111114] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-[#2D2D30] bg-[#0A0A0B] px-4 py-3 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center bg-[#1A1A1E] border border-[#2D2D30] text-[#D4AF37]">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider">AI BRAND STRATEGIST</h3>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[9px] font-mono text-emerald-400 uppercase">ONLINE</span>
                </div>
              </div>
              <div className="text-[10px] font-mono text-[#6E6E73] uppercase">
                TARGET: <span className="text-white">{brand.companyName}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleClearChat}
              className="p-1.5 text-[#6E6E73] hover:bg-[#1A1A1E] hover:text-white transition-colors"
              title="Clear Thread"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1.5 text-[#6E6E73] hover:bg-[#1A1A1E] hover:text-white transition-colors"
              title={isExpanded ? 'Collapse' : 'Expand'}
            >
              {isExpanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#6E6E73] hover:bg-[#1A1A1E] hover:text-white transition-colors"
              title="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Model Selector Strip */}
        <div className="flex items-center justify-between border-b border-[#2D2D30] bg-[#1A1A1E] px-3 py-1 text-[10px] font-mono text-[#8E8E93]">
          <div className="flex items-center gap-1.5">
            <Sliders className="h-3 w-3 text-[#6E6E73]" />
            <span className="uppercase">MODEL:</span>
          </div>
          <div className="flex gap-1">
            {[
              { id: 'gemini-3.1-pro-preview' as GeminiChatModel, label: '3.1 PRO' },
              { id: 'gemini-3.5-flash' as GeminiChatModel, label: '3.5 FLASH' },
              { id: 'gemini-3.1-flash-lite' as GeminiChatModel, label: 'LITE' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setSelectedModel(m.id)}
                className={`px-1.5 py-0.5 text-[9px] font-mono uppercase font-bold transition-all ${
                  selectedModel === m.id
                    ? 'bg-[#E5E5E7] text-[#0A0A0B]'
                    : 'border border-[#2D2D30] text-[#6E6E73] hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#0A0A0B]">
          {messages.map((msg) => {
            const isUser = msg.role === 'user';

            return (
              <div
                key={msg.id}
                className={`flex gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#1A1A1E] border border-[#2D2D30] text-[#D4AF37] mt-1">
                    <Sparkles className="h-3 w-3" />
                  </div>
                )}

                <div className={`flex flex-col max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`p-3 text-xs shadow-xs ${
                      isUser
                        ? 'bg-white text-black font-medium'
                        : 'bg-[#1A1A1E] border border-[#2D2D30] text-[#E5E5E7]'
                    }`}
                  >
                    {renderFormattedContent(msg.content)}
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-2 mt-1 text-[9px] font-mono text-[#6E6E73]">
                    <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {!isUser && (
                      <button
                        onClick={() => handleCopyMessage(msg.content, msg.id)}
                        className="hover:text-white flex items-center gap-0.5 ml-1"
                        title="Copy"
                      >
                        {copiedMsgId === msg.id ? <Check className="h-2.5 w-2.5 text-emerald-400" /> : <Copy className="h-2.5 w-2.5" />}
                      </button>
                    )}
                  </div>

                  {/* Suggested Action Chips */}
                  {!isUser && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {msg.suggestedActions.map((action, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(action)}
                          className="flex items-center gap-1 border border-[#2D2D30] bg-[#111114] px-2 py-0.5 text-[10px] font-mono text-[#8E8E93] hover:text-white hover:border-[#3A3A3D]"
                        >
                          <Lightbulb className="h-2.5 w-2.5 text-[#D4AF37]" />
                          <span>{action}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {isUser && (
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center bg-[#2D2D30] text-white mt-1">
                    <User className="h-3 w-3" />
                  </div>
                )}
              </div>
            );
          })}

          {isSending && (
            <div className="flex items-center gap-2 text-[10px] font-mono text-[#6E6E73] italic pl-8">
              <Sparkles className="h-3 w-3 animate-spin text-[#D4AF37]" />
              <span>STRATEGIST ANALYZING IDENTITY MATRIX...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="border-t border-[#2D2D30] bg-[#111114] p-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              id="brand-chat-input"
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={`Consult on ${brand.companyName}...`}
              disabled={isSending}
              className="flex-1 border border-[#2D2D30] bg-[#0A0A0B] px-3 py-2 text-xs font-mono text-white placeholder:text-[#6E6E73] focus:border-[#D4AF37] focus:outline-hidden disabled:opacity-50"
            />
            <button
              id="send-chat-btn"
              type="submit"
              disabled={!inputMessage.trim() || isSending}
              className="flex h-9 w-9 shrink-0 items-center justify-center bg-white text-black border border-[#3A3A3D] hover:bg-[#E5E5E7] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
