export default function VideoCard({ title, videoRef, muted = false }) {
    return (
      <div className="flex flex-col items-center gap-3 bg-white/5 rounded-2xl shadow-lg p-4 w-[360px]">
        <h2 className="text-lg font-semibold text-gray-100">{title}</h2>
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted={muted}
          className="w-full aspect-video rounded-xl bg-black shadow-md"
        />
      </div>
    );
  }
  