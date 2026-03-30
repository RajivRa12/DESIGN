import { MessageCircle, X, Send } from "lucide-react";
import { useState } from "react";

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Hi! 👋 I'm here to help. How can I assist you today?",
      time: "Now"
    }
  ]);

  const quickReplies = [
    "Tell me about programs",
    "Advisory services info",
    "Pricing details",
    "Schedule a call"
  ];

  const handleSend = () => {
    if (message.trim()) {
      setMessages([
        ...messages,
        { type: "user", text: message, time: "Now" },
        {
          type: "bot",
          text: "Thank you for your message! Our team will respond shortly. In the meantime, feel free to explore our programs or book a consultation.",
          time: "Now"
        }
      ]);
      setMessage("");
    }
  };

  const handleQuickReply = (reply: string) => {
    setMessages([
      ...messages,
      { type: "user", text: reply, time: "Now" },
      {
        type: "bot",
        text: "Great question! Let me connect you with the right information. You can also email us at akoininfo@gmail.com for detailed assistance.",
        time: "Now"
      }
    ]);
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 z-50"
        >
          <MessageCircle className="w-7 h-7" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border-2 border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold">Live Support</div>
                <div className="text-xs text-white/80">We typically reply instantly</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 hover:bg-white/20 rounded-lg flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                    msg.type === "user"
                      ? "bg-orange-500 text-white"
                      : "bg-gray-100 text-black"
                  }`}
                >
                  <div className="text-sm">{msg.text}</div>
                  <div
                    className={`text-xs mt-1 ${
                      msg.type === "user" ? "text-white/70" : "text-gray-500"
                    }`}
                  >
                    {msg.time}
                  </div>
                </div>
              </div>
            ))}
            
            {/* Quick Replies */}
            {messages.length < 3 && (
              <div className="space-y-2">
                <div className="text-xs text-gray-500 text-center">Quick replies:</div>
                {quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    className="w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 text-sm text-gray-700 rounded-lg transition-colors text-left border border-gray-200"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 transition-colors"
              />
              <button
                onClick={handleSend}
                className="w-10 h-10 bg-orange-500 hover:bg-orange-600 text-white rounded-lg flex items-center justify-center transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
