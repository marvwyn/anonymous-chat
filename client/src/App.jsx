window.global = window;
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import TextChat from "./pages/TextChat";
import VideoChat from "./pages/VideoChat";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/text-chat" element={<TextChat />} />
      <Route path="/video-chat" element={<VideoChat />} />
    </Routes>
  );
}