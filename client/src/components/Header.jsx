import { FaUserSecret } from "react-icons/fa";

export default function Header() {
  return (
    <header className="flex items-center gap-2 px-4 py-3 shadow bg-white">
      <FaUserSecret className="text-2xl text-indigo-600" />
      <h1 className="text-xl font-semibold text-gray-800">Anonymous Chat</h1>
    </header>
  );
}
