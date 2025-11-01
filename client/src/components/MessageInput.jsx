import { IoMdSend } from "react-icons/io";

export default function MessageInput({ input, setInput, sendMessage, onSkip }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    } else if (e.key === "Escape") {
      e.preventDefault();
      onSkip();
    }
  };
  return (
    <div className="p-4 flex items-center gap-2 border-t bg-white">
      <button
        onClick={onSkip}
        className="text-sm text-indigo-600 hover:underline"
      >
        Skip
      </button>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a message..."
        className="flex-1 border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />
      <button
        onClick={sendMessage}
        className="p-2 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600"
        >
        <IoMdSend className="text-xl" />
      </button>
    </div>
  );
}
