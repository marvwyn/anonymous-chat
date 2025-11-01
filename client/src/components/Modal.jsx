import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Modal({ onClose,chatType }) {
  const [ageGroup, setAgeGroup] = useState("");
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  const handleContinue = () => {
    if (agreed && ageGroup === "18+") {
      const path = chatType === "video" ? "/video-chat" : "/text-chat";
      navigate(path);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 w-[90%] max-w-md shadow-lg text-gray-800 relative">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Choose Age Group</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-800 text-xl"
          >
            &times;
          </button>
        </div>

        <div className="flex gap-4 mb-2">
          <button
            className={`px-4 py-2 rounded-full border ${
              ageGroup === "18+" ? "bg-purple-600 text-white" : "bg-gray-100"
            }`}
            onClick={() => setAgeGroup("18+")}
          >
            18+
          </button>
          <button
            className={`px-4 py-2 rounded-full border ${
              ageGroup === "<18" ? "bg-purple-600 text-white" : "bg-gray-100"
            }`}
            onClick={() => setAgeGroup("<18")}
          >
            Below 18
          </button>
        </div>

        {/* Show warning if user selects <18 */}
        {ageGroup === "<18" && (
          <p className="text-red-600 text-sm font-semibold mb-2">
            Sorry, this app is not intended for users under 18.
          </p>
        )}

        <label className="flex items-center text-sm mb-4">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mr-2"
          />
          I have read and agree to the&nbsp;
          <a href="#" className="underline text-purple-600">
          Terms and Conditions
          </a>.
        </label>

        <button
          className={`w-full py-2 rounded-full text-white font-semibold ${
            agreed && ageGroup === "18+"
              ? "bg-purple-600 hover:bg-purple-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
          onClick={handleContinue}
          disabled={!agreed || ageGroup !== "18+"}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
