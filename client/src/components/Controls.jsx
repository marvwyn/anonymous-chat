export default function Controls({ startMatch, leave, status }) {
    return (
      <div className="flex flex-col items-center gap-3 mt-4">
        <div className="flex gap-4">
          <button
            onClick={startMatch}
            disabled={status === "finding" || status === "matched"}
            className="px-6 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 transition text-white font-medium shadow-md"
          >
            Find Random
          </button>
          <button
            onClick={leave}
            className="px-6 py-2 rounded-xl bg-red-600 hover:bg-red-700 transition text-white font-medium shadow-md"
          >
            Leave
          </button>
        </div>
        <p className="text-sm text-gray-400">
          Status: <span className="font-medium text-gray-200">{status}</span>
        </p>
      </div>
    );
  }
  