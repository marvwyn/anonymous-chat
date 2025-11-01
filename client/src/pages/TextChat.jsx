import { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import Header from "../components/Header";
import ChatBox from "../components/ChatBox";
import MessageInput from "../components/MessageInput";

export default function TextChat() {
  const socketRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    socketRef.current = io("https://192.168.0.188:4000");

    socketRef.current.emit("anonymous-join");

    socketRef.current.on("partner-found", () => {
      setMessages([]);
      setConnected(true);
    });

    socketRef.current.on("waiting", () => {
      setConnected(false);
    });

    socketRef.current.on("partner-disconnected", () => {
      setMessages([]);
      setConnected(false);
    });

    socketRef.current.on("message", (msg) => {
      setMessages((prev) => [...prev, { text: msg, sender: "partner" }]);
    });

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  const sendMessage = () => {
    if (input.trim()) {
      socketRef.current.emit("message", input);
      setMessages((prev) => [...prev, { text: input, sender: "me" }]);
      setInput("");
    }
  };

  const handleSkip = () => {
    setMessages([]);
    setConnected(false);
    socketRef.current.emit("anonymous-skip");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Header />
      <ChatBox messages={messages} connected={connected} />
      <MessageInput
        input={input}
        setInput={setInput}
        sendMessage={sendMessage}
        onSkip={handleSkip}
      />
    </div>
  );
}
