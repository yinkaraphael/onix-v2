import React, { useState, useRef } from 'react';
import { getAssetUrl } from '../utils/assets';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  X,
} from 'lucide-react';

interface FacilityBrowserVideoProps {
  onOpenTourModal?: () => void;
}

export const FacilityBrowserVideo: React.FC<FacilityBrowserVideoProps> = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const dataHallPosterUrl = getAssetUrl(
    'assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-61_2abbcde5.jpg'
  );

  const startAerialVideo = () => {
    setShowVideo(true);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    if (!showVideo) {
      startAerialVideo();
      return;
    }
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (!document.fullscreenElement) {
        containerRef.current.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const returnToHallPhoto = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setIsPlaying(false);
    setShowVideo(false);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[1434px] mx-auto rounded-[32px] overflow-hidden bg-slate-950 group transition-all select-none"
    >
      <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden">
        {!showVideo ? (
          <div
            onClick={startAerialVideo}
            role="button"
            tabIndex={0}
            aria-label="Watch campus aerial video"
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                startAerialVideo();
              }
            }}
            className="relative w-full h-full cursor-pointer"
          >
            <img
              src={dataHallPosterUrl}
              alt="Inside the Tier IV Constructed Facility server rack corridor at Onix Accra"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent pointer-events-none"
              aria-hidden="true"
            />

            {/* Centered Play Trigger */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <span className="min-h-[48px] px-6 py-3 bg-transparent hover:bg-[#B12D24] text-white text-sm sm:text-base font-semibold rounded-full border-2 border-white/90 hover:border-[#B12D24] inline-flex items-center gap-2.5 transition-colors">
                <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-white shrink-0" />
                <span>Watch campus aerial video</span>
              </span>
            </div>

            {/* Bottom-Center Caption */}
            <div className="absolute bottom-4 sm:bottom-6 inset-x-4 flex justify-center pointer-events-none">
              <div className="text-center text-white space-y-0.5 max-w-2xl px-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                  Onix Accra #1 · Phase 1 Data Hall
                </p>
                <p className="text-xs sm:text-sm md:text-base text-slate-100/95">
                  Server rack corridor with overhead dual-path power and fiber distribution.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div
            onClick={togglePlay}
            className="relative w-full h-full bg-black cursor-pointer"
            role="button"
            tabIndex={0}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                togglePlay();
              }
            }}
          >
            <video
              ref={videoRef}
              src={getAssetUrl('assets/aistudio/drone_footage_onix__conv2__155cf905.mp4')}
              poster={dataHallPosterUrl}
              preload="auto"
              autoPlay
              muted={isMuted}
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            />

            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 pointer-events-none transition-opacity duration-200">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center text-white pl-1 border border-white/20">
                  <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-white" />
                </div>
              </div>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-5 right-5 sm:bottom-6 sm:right-6 z-20 flex items-center gap-1.5 bg-black/60 hover:bg-black/80 backdrop-blur-md px-2.5 py-1.5 rounded-full transition-colors border border-white/15"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePlay();
                }}
                className="p-2 text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer focus:outline-none"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                className="p-2 text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer focus:outline-none"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleFullscreen();
                }}
                className="p-2 text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer focus:outline-none"
                aria-label="Toggle fullscreen"
                title="Fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  returnToHallPhoto();
                }}
                className="p-2 text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer focus:outline-none"
                aria-label="Return to data hall photo"
                title="Show data hall photo"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
