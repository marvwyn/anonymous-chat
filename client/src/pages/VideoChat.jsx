// VideoChat.jsx
import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import VideoCard from "../components/VideoCard";
import Controls from "../components/Controls";
import Header from "../components/Header";
const SIGNALING_URL = "https://192.168.0.188:4000"; // change if deployed

export default function VideoChat() {
  const localRef = useRef();
  const remoteRef = useRef();
  const pcRef = useRef(null);
  const socketRef = useRef(null);
  const localStreamRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const rtcConfig = {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" } // STUN server
      // Add TURN here for production
    ]
  };

  useEffect(() => {
    socketRef.current = io(SIGNALING_URL);
    const socket = socketRef.current;

    socket.on("connect", () => setStatus("connected"));
    socket.on("status", (s) => setStatus(s.state));

    // Matched with peer
    socket.on("matched", async ({ peerId, initiator }) => {
      console.log("Matched with", peerId, initiator ? "initiator" : "receiver");
      setStatus("matched");
      await startWebRTC(initiator, peerId);
    });

    // Handle incoming signal
    socket.on("signal", async ({ from, data }) => {
      if (!pcRef.current) {
        await startWebRTC(false, from);
      }
      if (data.sdp) {
        const desc = new RTCSessionDescription(data.sdp);
        await pcRef.current.setRemoteDescription(desc);
        if (desc.type === "offer") {
          const answer = await pcRef.current.createAnswer();
          await pcRef.current.setLocalDescription(answer);
          socket.emit("signal", { to: from, data: { sdp: pcRef.current.localDescription } });
        }
      } else if (data.candidate) {
        await pcRef.current.addIceCandidate(new RTCIceCandidate(data.candidate));
      }
    });

    socket.on("peer_left", () => {
      cleanupPeer();
      setStatus("peer_left");
    });

    return () => {
      socket.disconnect();
      cleanupAll();
    };
  }, []);

  async function getLocalStream() {
    if (localStreamRef.current) return localStreamRef.current;
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    localStreamRef.current = stream;
    if (localRef.current) localRef.current.srcObject = stream;
    return stream;
  }

  async function startMatch() {
    setStatus("finding");
    socketRef.current.emit("find_match");
  }

  async function startWebRTC(initiator, peerId) {
    const pc = new RTCPeerConnection(rtcConfig);
    pcRef.current = pc;

    // Add local stream
    const localStream = await getLocalStream();
    localStream.getTracks().forEach(track => pc.addTrack(track, localStream));

    // Handle remote stream
    const remoteStream = new MediaStream();
    if (remoteRef.current) remoteRef.current.srcObject = remoteStream;
    pc.ontrack = (event) => event.streams[0].getTracks().forEach(t => remoteStream.addTrack(t));

    // ICE candidates
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        socketRef.current.emit("signal", { to: peerId, data: { candidate: event.candidate } });
      }
    };

    if (initiator) {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socketRef.current.emit("signal", { to: peerId, data: { sdp: pc.localDescription } });
    }
  }

  function cleanupPeer() {
    if (pcRef.current) {
      pcRef.current.close();
      pcRef.current = null;
    }
    if (remoteRef.current) remoteRef.current.srcObject = null;
  }

  function cleanupAll() {
    cleanupPeer();
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(t => t.stop());
      localStreamRef.current = null;
    }
  }

  function leave() {
    socketRef.current.emit("leave");
    cleanupAll();
    setStatus("idle");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <Header />
      
      <div className="flex flex-col items-center gap-10 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <VideoCard title="You" videoRef={localRef} muted />
          <VideoCard title="Stranger" videoRef={remoteRef} />
        </div>

        <Controls startMatch={startMatch} leave={leave} status={status} />
      </div>
    </div>
  );
}
