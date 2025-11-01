import Modal from "../components/Modal";
import { useState } from "react";

export default function LandingPage() {
  const [showModal, setShowModal] = useState(false);
  const [chatType, setChatType] = useState("");

  const handleTextChatClick = () => {
    setChatType("text");
    setShowModal(true);
  };

  const handleVideoChatClick = () => {
    setChatType("video");
    setShowModal(true);
  };

  return (
    <div className="relative h-screen w-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 overflow-hidden flex items-center justify-center text-white">
      {/* Background Blur Circles */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-pink-400 rounded-full opacity-30 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-indigo-400 rounded-full opacity-30 blur-3xl" />

      <div className="z-10 text-center px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">Talk to Strangers</h1>
        <p className="text-lg md:text-xl mb-8 max-w-xl mx-auto text-white/90">
          Meet new people anonymously through secure text or video chat.
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <button
            onClick={handleVideoChatClick}
            className="bg-white text-purple-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-purple-100 transition"
          >
            Video Chat
          </button>
          <button
            onClick={handleTextChatClick}
            className="bg-white text-purple-700 font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-purple-100 transition"
          >
            Text Chat
          </button>
        </div>
      </div>

      {showModal && <Modal chatType={chatType} onClose={() => setShowModal(false)} />}
    </div>
  );
}
