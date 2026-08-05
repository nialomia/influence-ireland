import { useState } from "react";
import { ArrowLeft, Search, Send, Paperclip, MoreVertical, Shield, CheckCheck } from "lucide-react";

interface MessagesScreenProps {
  onNavigate: (screen: string) => void;
}

const conversations = [
  {
    id: 1,
    name: "Ballygowan Water",
    avatar: "💧",
    lastMessage: "We loved your proposal! Can we schedule a quick call?",
    time: "2m ago",
    unread: 2,
    type: "brand",
  },
  {
    id: 2,
    name: "Avoca",
    avatar: "🛍️",
    lastMessage: "Hi Aoife, we'd like to invite you to our autumn campaign.",
    time: "1h ago",
    unread: 1,
    type: "brand",
  },
  {
    id: 3,
    name: "Brown Thomas",
    avatar: "🏬",
    lastMessage: "Thanks for sending over your media kit!",
    time: "3h ago",
    unread: 0,
    type: "brand",
  },
  {
    id: 4,
    name: "Bulmers Ireland",
    avatar: "🍎",
    lastMessage: "Contract is ready for signing. Please review.",
    time: "Yesterday",
    unread: 0,
    type: "brand",
  },
];

const initialMessages = [
  { id: 1, text: "Hi Aoife! We came across your profile and absolutely love your lifestyle content. We think you'd be a perfect fit for our Summer Hydration campaign.", sender: "other", time: "10:02 AM", read: true },
  { id: 2, text: "Hi! Thank you so much, that's really kind! I'd love to learn more about the campaign 😊", sender: "me", time: "10:15 AM", read: true },
  { id: 3, text: "We're looking for 4 Instagram posts and 2 TikToks over 6 weeks. Budget is €1,200 all in. Full creative control is yours.", sender: "other", time: "10:17 AM", read: true },
  { id: 4, text: "That sounds amazing! I'll have a look at the brief and come back to you with some ideas by Thursday.", sender: "me", time: "10:20 AM", read: true },
  { id: 5, text: "Perfect! We loved your proposal! Can we schedule a quick call to go over the timeline?", sender: "other", time: "2m ago", read: false },
];

export function MessagesScreen({ onNavigate }: MessagesScreenProps) {
  const [view, setView] = useState<"list" | "chat">("list");
  const [activeConvo, setActiveConvo] = useState<typeof conversations[0] | null>(null);
  const [inputText, setInputText] = useState("");
  const [chatMessages, setChatMessages] = useState(initialMessages);

  if (view === "chat" && activeConvo) {
    return (
      <div className="h-full flex flex-col bg-[#F8FAFC]">
        {/* Chat header */}
        <div className="bg-white px-4 pt-4 pb-3 border-b border-black/5 flex items-center gap-3">
          <button
            onClick={() => setView("list")}
            className="w-9 h-9 rounded-full bg-[#F1F5F9] flex items-center justify-center"
          >
            <ArrowLeft size={18} className="text-[#111827]" />
          </button>
          <div className="w-10 h-10 bg-[#F1F5F9] rounded-full flex items-center justify-center text-xl">
            {activeConvo.avatar}
          </div>
          <div className="flex-1">
            <p className="text-[#111827] font-bold text-sm">{activeConvo.name}</p>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-[#22C55E] rounded-full" />
              <p className="text-[#64748B] text-xs">Online</p>
              <span className="text-[#64748B] text-xs">·</span>
              <Shield size={10} className="text-[#0A66FF]" />
              <p className="text-[#0A66FF] text-[10px] font-semibold">Encrypted</p>
            </div>
          </div>
          <button className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center">
            <MoreVertical size={16} className="text-[#64748B]" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          <div className="text-center mb-2">
            <span className="text-[10px] text-[#64748B] bg-white border border-black/5 px-3 py-1 rounded-full">
              🔒 End-to-end encrypted · GDPR compliant
            </span>
          </div>
          {chatMessages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.sender === "me" ? "justify-end" : "justify-start"}`}
            >
              {m.sender === "other" && (
                <div className="w-7 h-7 bg-[#F1F5F9] rounded-full flex items-center justify-center text-base mr-2 flex-shrink-0 self-end mb-1">
                  {activeConvo.avatar}
                </div>
              )}
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                  m.sender === "me"
                    ? "bg-[#0A66FF] text-white rounded-br-md"
                    : "bg-white text-[#111827] rounded-bl-md border border-black/5 shadow-sm"
                }`}
              >
                <p className="text-sm leading-relaxed">{m.text}</p>
                <div className={`flex items-center justify-end gap-1 mt-1 ${m.sender === "me" ? "text-white/60" : "text-[#64748B]"}`}>
                  <span className="text-[10px]">{m.time}</span>
                  {m.sender === "me" && (
                    <CheckCheck size={12} className={m.read ? "text-white" : "text-white/50"} />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Input bar */}
        <div className="bg-white border-t border-black/5 px-4 py-3 pb-6 flex items-end gap-3">
          <button className="w-9 h-9 bg-[#F1F5F9] rounded-full flex items-center justify-center flex-shrink-0 mb-0.5">
            <Paperclip size={16} className="text-[#64748B]" />
          </button>
          <div className="flex-1 bg-[#F1F5F9] rounded-2xl px-4 py-2.5 min-h-[40px] flex items-center">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-transparent text-sm text-[#111827] outline-none placeholder-[#94A3B8]"
            />
          </div>
          <button
            onClick={() => {
              const text = inputText.trim();
              if (!text) return;
              const now = new Date();
              const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
              setChatMessages((prev) => [...prev, { id: prev.length + 1, text, sender: "me", time, read: false }]);
              setInputText("");
            }}
            className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 mb-0.5 transition-all ${
              inputText.trim() ? "bg-[#0A66FF] shadow-lg shadow-[#0A66FF]/30" : "bg-[#F1F5F9]"
            }`}
          >
            <Send size={15} className={inputText.trim() ? "text-white" : "text-[#64748B]"} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#F8FAFC]">
      {/* Header */}
      <div className="bg-white px-5 pt-5 pb-4 border-b border-black/5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#111827] text-xl font-bold">Messages</h2>
          <span className="bg-[#0A66FF] text-white text-xs font-bold px-2.5 py-1 rounded-full">
            3 unread
          </span>
        </div>
        <div className="flex items-center gap-2 bg-[#F1F5F9] rounded-xl px-3 py-2.5">
          <Search size={16} className="text-[#64748B]" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="flex-1 bg-transparent text-sm text-[#111827] outline-none placeholder-[#94A3B8]"
          />
        </div>
      </div>

      {/* Conversations */}
      <div className="flex-1 overflow-y-auto pb-24">
        {conversations.map((c) => (
          <button
            key={c.id}
            onClick={() => { setActiveConvo(c); setView("chat"); }}
            className="w-full text-left px-5 py-4 border-b border-black/5 flex items-start gap-3 hover:bg-gray-50 transition-colors active:bg-gray-100"
          >
            <div className="relative">
              <div className="w-12 h-12 bg-[#F1F5F9] rounded-2xl flex items-center justify-center text-2xl flex-shrink-0">
                {c.avatar}
              </div>
              {c.unread > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#0A66FF] rounded-full flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">{c.unread}</span>
                </div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <p className={`text-sm ${c.unread > 0 ? "font-bold text-[#111827]" : "font-semibold text-[#374151]"}`}>
                  {c.name}
                </p>
                <span className="text-[#64748B] text-[11px] flex-shrink-0">{c.time}</span>
              </div>
              <p className={`text-xs truncate ${c.unread > 0 ? "text-[#111827] font-medium" : "text-[#64748B]"}`}>
                {c.lastMessage}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
