import { useRef, useEffect, useState } from "react";

export default function VideoPlayer() {
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [error, setError] = useState(false);

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "00:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${String(minutes).padStart(2, "0")}:${String(
      seconds
    ).padStart(2, "0")}`;
  };

  // PLAY / PAUSE
  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch (err) {
        console.error("Playback error:", err);
      }
    } else {
      video.pause();
    }
  };

  // MUTE
  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
  };

  // VOLUME
  const handleVolumeChange = (e) => {
    const video = videoRef.current;
    if (!video) return;

    const value = Number(e.target.value);

    video.volume = value;
    video.muted = value === 0;
  };

  // SEEK
  const handleSeek = (e) => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration)) return;

    video.currentTime = Number(e.target.value);
  };

  // FULLSCREEN
  const toggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;

    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
    }
  };

  // PICTURE IN PICTURE
  const togglePiP = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      if (!document.pictureInPictureEnabled) return;

      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await video.requestPictureInPicture();
      }
    } catch (err) {
      console.error("PiP error:", err);
    }
  };

  // KEYBOARD SHORTCUTS
  useEffect(() => {
    const handleKeyDown = (e) => {
      const video = videoRef.current;
      if (!video) return;

      if (
        ["INPUT", "TEXTAREA", "SELECT"].includes(
          e.target.tagName
        ) ||
        e.target.isContentEditable
      ) {
        return;
      }

      if (e.ctrlKey || e.altKey || e.metaKey) return;

      switch (e.key.toLowerCase()) {
        case " ":
          if (e.target.tagName === "BUTTON") return;
          e.preventDefault();
          video.paused ? video.play().catch(console.error) : video.pause();
          break;

        case "f":
          e.preventDefault();
          toggleFullscreen();
          break;

        case "i":
          e.preventDefault();
          togglePiP();
          break;

        case "m":
          video.muted = !video.muted;
          break;

        case "arrowleft":
          e.preventDefault();
          video.currentTime = Math.max(0, video.currentTime - 5);
          break;

        case "arrowright":
          e.preventDefault();
          video.currentTime = Math.min(
            video.duration || 0,
            video.currentTime + 5
          );
          break;

        case "arrowup":
          e.preventDefault();
          video.volume = Math.min(1, video.volume + 0.1);
          video.muted = false;
          break;

        case "arrowdown":
          e.preventDefault();
          video.volume = Math.max(0, video.volume - 0.1);
          break;

        case "j":
          video.currentTime = Math.max(0, video.currentTime - 10);
          break;

        case "l":
          video.currentTime = Math.min(
            video.duration || 0,
            video.currentTime + 10
          );
          break;

        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full bg-gray-950 flex items-center justify-center p-4"
    >
      <div className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-black shadow-2xl">

        {/* VIDEO */}
        <video
          ref={videoRef}
         src="https://videos.pexels.com/video-files/19912847/19912847-hd_1920_1080_30fps.mp4"
          className="block w-full aspect-video object-contain"
          playsInline
          preload="metadata"
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(e) =>
            setCurrentTime(e.currentTarget.currentTime)
          }
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration);
            setError(false);
          }}
          onDurationChange={(e) =>
            setDuration(e.currentTarget.duration)
          }
          onVolumeChange={(e) => {
            setIsMuted(e.currentTarget.muted);
            setVolume(e.currentTarget.volume);
          }}
          onError={() => setError(true)}
        />

        {/* ERROR MESSAGE */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black text-white gap-3">
            <p className="text-red-400 text-lg">
              Unable to load video
            </p>
            <p className="text-sm text-gray-400">
              Please check your internet connection or video URL.
            </p>
          </div>
        )}

        {/* CONTROL BAR */}
        <div className="bg-gray-900 text-white px-4 py-3">

          {/* PROGRESS */}
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            className="w-full accent-red-500 cursor-pointer mb-3"
            aria-label="Video progress"
          />

          <div className="flex items-center justify-between gap-3 flex-wrap">

            {/* LEFT */}
            <div className="flex items-center gap-4">

              {/* PLAY */}
              <button
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="hover:text-red-400"
              >
                {isPlaying ? "⏸" : "▶"}
              </button>

              {/* MUTE */}
              <button
                onClick={toggleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="hover:text-red-400"
              >
                {isMuted || volume === 0 ? "🔇" : "🔊"}
              </button>

              {/* VOLUME */}
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-20 accent-red-500 cursor-pointer"
                aria-label="Volume"
              />

              {/* TIME */}
              <span className="text-xs sm:text-sm whitespace-nowrap">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-4">

              <button
                onClick={togglePiP}
                title="Picture in Picture (I)"
                aria-label="Picture in Picture"
                className="hover:text-red-400"
              >
                PiP
              </button>

              <button
                onClick={toggleFullscreen}
                title="Fullscreen (F)"
                aria-label="Fullscreen"
                className="hover:text-red-400"
              >
                ⛶
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
