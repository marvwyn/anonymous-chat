export default function ChatBox({ messages,connected }) {
    return (
      <main className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-gradient-to-br from-blue-50 to-purple-50">
        {messages.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">{connected ? "Start chatting anonymously..." : "Waiting for a partner..."}</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-max px-4 py-2 rounded-xl ${
                msg.sender === "me"
                  ? "bg-indigo-500 text-white ml-auto"
                  : "bg-white text-gray-800"
              } shadow`}
            >
              {msg.text}
            </div>
          ))
        )}
      </main>
    );
  }

  