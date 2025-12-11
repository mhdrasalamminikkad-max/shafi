import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Maximize, SkipBack, SkipForward } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { GlassButton } from "./GlassButton";

interface GlassVideoPlayerProps {
  videoUrl: string;
  title: string;
  onComplete?: () => void;
}

export function GlassVideoPlayer({ videoUrl, title, onComplete }: GlassVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      setProgress((video.currentTime / video.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      onComplete?.();
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("ended", handleEnded);
    };
  }, [onComplete]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickPosition = (e.clientX - rect.left) / rect.width;
    if (videoRef.current) {
      videoRef.current.currentTime = clickPosition * duration;
    }
  };

  const skip = (seconds: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative backdrop-blur-xl bg-black/40 border border-white/20 dark:border-white/10 rounded-2xl overflow-hidden shadow-glass-lg group"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => isPlaying && setShowControls(false)}
    >
      <div className="relative aspect-video bg-black">
        <video
          ref={videoRef}
          src={videoUrl}
          className="w-full h-full object-contain"
          onClick={togglePlay}
          data-testid="video-player"
        />

        <motion.div
          initial={false}
          animate={{ opacity: showControls || !isPlaying ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none"
        />

        {!isPlaying && (
          <motion.button
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center"
            data-testid="button-play-video"
          >
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center border border-white/30 shadow-glass-glow">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
          </motion.button>
        )}

        <motion.div
          initial={false}
          animate={{ opacity: showControls || !isPlaying ? 1 : 0, y: showControls || !isPlaying ? 0 : 20 }}
          transition={{ duration: 0.3 }}
          className="absolute top-0 left-0 right-0 p-4"
        >
          <h3 className="text-white font-semibold text-lg drop-shadow-lg" data-testid="text-video-title">
            {title}
          </h3>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: showControls || !isPlaying ? 1 : 0, y: showControls || !isPlaying ? 0 : 20 }}
          transition={{ duration: 0.3 }}
          className="absolute bottom-0 left-0 right-0 p-4"
        >
          <div
            className="h-2 bg-white/20 rounded-full cursor-pointer mb-4 group/progress"
            onClick={handleSeek}
            data-testid="slider-video-progress"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity" />
            </motion.div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <GlassButton
                variant="ghost"
                size="sm"
                onClick={() => skip(-10)}
                className="text-white"
                data-testid="button-skip-back"
              >
                <SkipBack className="w-4 h-4" />
              </GlassButton>
              
              <GlassButton
                variant="ghost"
                size="sm"
                onClick={togglePlay}
                className="text-white"
                data-testid="button-toggle-play"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </GlassButton>
              
              <GlassButton
                variant="ghost"
                size="sm"
                onClick={() => skip(10)}
                className="text-white"
                data-testid="button-skip-forward"
              >
                <SkipForward className="w-4 h-4" />
              </GlassButton>

              <span className="text-white text-sm ml-2">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <GlassButton
                variant="ghost"
                size="sm"
                onClick={toggleMute}
                className="text-white"
                data-testid="button-toggle-mute"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </GlassButton>
              
              <GlassButton
                variant="ghost"
                size="sm"
                onClick={toggleFullscreen}
                className="text-white"
                data-testid="button-fullscreen"
              >
                <Maximize className="w-4 h-4" />
              </GlassButton>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
