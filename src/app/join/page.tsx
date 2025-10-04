"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function JoinPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");

  const handleJoin = () => {
    if (username.trim()) {
      localStorage.setItem("chat_username", username);
      router.push("/");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-80 text-center">
        <h1 className="text-2xl font-semibold mb-4">👋 Join Chat</h1>
        <input
          type="text"
          placeholder="Enter your name..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleJoin()}
          className="w-full border border-gray-300 rounded-md px-3 py-2 mb-4 outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleJoin}
          className="bg-blue-600 text-white py-2 px-4 rounded-md w-full hover:bg-blue-700"
        >
          Join Chat
        </button>
      </div>
    </div>
  );
}
