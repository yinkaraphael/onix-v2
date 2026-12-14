import React, { useState, useRef, useEffect } from 'react';
import { getAssetUrl } from '../utils/assets';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
} from 'lucide-react';

interface FacilityBrowserVideoProps {
  onOpenTourModal?: () => void;
}

interface NetworkInformationLike {
  saveData?: boolean;
}

export const FacilityBrowserVideo: React.FC<FacilityBrowserVideoProps> = () => {
  const [shouldAutoplay, setShouldAutoplay] = useState<boolean>(true);
  const [userStarted, setUserStarted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const dataHallPosterUrl = getAssetUrl(
    'assets/aistudio/ONIX_DATA_CENTER-_KEELSON_STUDIOS-61_2abbcde5.jpg'
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const navConnection = (
      navigator as Navigator & { connection?: NetworkInformationLike }
    ).connection;
    const isSaveData = Boolean(navConnection?.saveData);

    const updateAutoplayPolicy = () => {
      const restricted = mediaQuery.matches || isSaveData;
      setShouldAutoplay(!restricted);
    };

    const handleResize = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };

    updateAutoplayPolicy();
    mediaQuery.addEventListener('change', updateAutoplayPolicy);
    window.addEventListener('resize', handleResize);
    return () => {
      mediaQuery.removeEventListener('change', updateAutoplayPolicy);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const showLiveVideo = shouldAutoplay || userStarted;

  useEffect(() => {
    if (!showLiveVideo) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [showLiveVideo, isMobileViewport]);

  const togglePlay = () => {
    if (!showLiveVideo) {
      setUserStarted(true);
      setIsPlaying(true);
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

  const videoSrc = getAssetUrl(
    isMobileViewport
      ? 'assets/aistudio/drone_accra_building_mobile.mp4'
      : 'assets/aistudio/drone_accra_building_hd.mp4'
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[1434px] mx-auto rounded-[32px] overflow-hidden bg-slate-950 select-none"
    >
      <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden">
        {showLiveVideo ? (
          <video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            poster={dataHallPosterUrl}
            preload="auto"
            autoPlay
            muted
            loop
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <img
            src={dataHallPosterUrl}
            alt="Inside the Tier IV Constructed Facility server rack corridor at Onix Accra"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        )}

        {/* Soft dark scrim so bottom caption and corner controls remain legible */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Bottom-Center Caption */}
        <div className="absolute bottom-4 sm:bottom-6 inset-x-4 sm:inset-x-28 flex justify-center pointer-events-none">
          <div className="text-center text-white space-y-0.5 max-w-2xl px-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-200">
              {showLiveVideo
                ? 'Onix Accra #1 · Phase 1 Facility'
                : 'Onix Accra #1 · Phase 1 Data Hall'}
            </p>
            <p className="text-xs sm:text-sm md:text-base text-slate-100/95">
              {showLiveVideo
                ? 'Aerial view of the Tier IV Constructed Facility campus and operations building.'
                : 'Server rack corridor with overhead dual-path power and fiber distribution.'}
            </p>
          </div>
        </div>

        {/* Corner Controls: Pause/Play, Mute, Fullscreen */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-center gap-1 bg-black/60 hover:bg-black/80 backdrop-blur-md px-2 py-1.5 rounded-full transition-colors border border-white/15">
          <button
            type="button"
            onClick={togglePlay}
            className="w-9 h-9 flex items-center justify-center text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {showLiveVideo && (
            <button
              type="button"
              onClick={toggleMute}
              className="w-9 h-9 flex items-center justify-center text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={handleFullscreen}
            className="w-9 h-9 flex items-center justify-center text-white/90 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Toggle fullscreen"
            title="Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
