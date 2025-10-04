"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import socket from "@/lib/socket";

interface Message {
  _id?: string;
  text: string;
  user: string;
  createdAt?: string;
}

export default function ChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const name = localStorage.getItem("chat_username");
    if (!name) {
      router.push("/join");
      return;
    }
    setUsername(name);
    socket.emit("join", name);

    // Fetch old messages
    const fetchMessages = async () => {
      const res = await fetch("http://localhost:5000/api/messages");
      const data = await res.json();
      setMessages(data);
    };
    fetchMessages();

    // Listen for real-time updates
    socket.on("message", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("system", (msg: string) => {
      setMessages((prev) => [...prev, { text: msg, user: "System" }]);
    });

    return () => {
      socket.off("message");
      socket.off("system");
    };
  }, [router]);

  const sendMessage = () => {
    if (input.trim() && username) {
      socket.emit("message", { text: input, user: username });
      setInput("");
    }
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white py-3 px-4 flex justify-between items-center">
          <h1 className="font-semibold text-lg">💬 Real-Time Chat</h1>
          <span className="text-sm opacity-90">You: {username}</span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, i) => (
            <div
              key={msg._id || i}
              className={`flex ${
                msg.user === username ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-xl shadow-sm ${
                  msg.user === "System"
                    ? "bg-gray-100 text-gray-600 text-center mx-auto text-sm italic"
                    : msg.user === username
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-900"
                }`}
              >
                {msg.user !== username && msg.user !== "System" && (
                  <p className="text-xs font-semibold text-blue-600 mb-1">
                    {msg.user}
                  </p>
                )}
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="flex border-t border-gray-200">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 outline-none text-gray-800"
          />
          <button
            onClick={sendMessage}
            className="bg-blue-600 text-white px-6 hover:bg-blue-700"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
