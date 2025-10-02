import React, { useEffect, useRef, useState } from "react";
import { ChatMessage, type ChatMessageProps } from "../components/ChatMessage";
import { Button } from "../components/Button";
import { Input } from "../components/Input";
import { SendIcon } from "../icons/SendIcon";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const ChatRoom: React.FC<{ roomId: string }> = ({ roomId }) => {
  const [messages, setMessages] = useState<ChatMessageProps[]>([]);
  const [inputValue, setInputValue] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const ws = new WebSocket(`${BACKEND_URL}?roomId=${roomId}`);
    socketRef.current = ws;

    ws.onopen = () => {
      console.log("Connetd to room:", roomId);
    };

    ws.onmessage = (e) => {
      const data = JSON.parse(e.data);

      if (data.type === "chat") {
        setMessages((prev) => [
          ...prev,
          {
            sender: data.sender,
            message: data.message,
            timestamp: data.timeStamp,
            isOwnMessage: false,
          },
        ]);
      }
    };

    ws.onclose = () => {
      console.log("Disconnected from server");
    };

    return () => {
      ws.close();
    };
  }, [roomId]);

  const handleSendMessage = () => {
    if (!inputValue.trim() || !socketRef.current) return;

    const newMessage = {
      message: inputValue,
      timeStamp: Date.now(),
      roomId,
    };

    socketRef.current.send(inputValue);

    setMessages((prev) => [
      ...prev,
      {
        sender: "me",
        message: inputValue,
        timestamp: newMessage.timeStamp,
        isOwnMessage: true,
      },
    ]);
    setInputValue("");
  };

  // scroll to bottom on new message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <div className="h-screen flex flex-col items-center p-6 overflow-hidden">
      {/* Inner box */}
      <div className="w-full max-w-4xl flex flex-col flex-1 border border-purple-400 shadow-lg bg-[#0a0a0a] overflow-hidden">
        {/* Header */}
        <header className="p-3 text-purple-400 flex justify-between items-center">
          <h1 className="text-lg">Room: {roomId}</h1>
          <Button size="sm" variant="secondary">
            Exit
          </Button>
        </header>

        {/* Messages */}
        <main className="flex-1 border-4 mx-3 border-purple-400 overflow-y-auto p-4 space-y-3 scrollbar-hide">
          {messages.map((msg, i) => (
            <ChatMessage key={i} {...msg} />
          ))}
          {/* dummy div at end to scroll to*/}
          <div ref={messagesEndRef} />
        </main>

        {/* Input */}
        <footer className="p-3 flex items-center gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            onSubmit={handleSendMessage}
            className="flex-1"
          />
          <Button size="md" onClick={handleSendMessage}>
            <SendIcon size="lg" />
          </Button>
        </footer>
      </div>
    </div>
  );
};
