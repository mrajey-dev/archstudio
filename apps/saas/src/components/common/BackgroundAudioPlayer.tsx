import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Volume1, 
  Music, 
  Sliders, 
  X, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

// Helper to extract YouTube video ID from various link formats
export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const regExp = /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/|live\/))([\w-]{11})/i;
  const match = url.match(regExp);
  return match && match[1] ? match[1] : null;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export const BackgroundAudioPlayer: React.FC = () => {
  const { websiteCMS } = useApp();
  const backgroundAudio = websiteCMS.backgroundAudio;

  // Persistence keys
  const STORAGE_MUTED_KEY = 'archistudio_audio_muted';
  const STORAGE_VOL_KEY = 'archistudio_audio_volume';

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const [volume, setVolume] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_VOL_KEY);
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) return parsed;
      }
    } catch {}
    return backgroundAudio?.defaultVolume ?? 25;
  });

  const [isExpanded, setIsExpanded] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // References
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytPlayerRef = useRef<any>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);

  // Determine source type
  const rawUrl = backgroundAudio?.url?.trim() || '';
  const ytId = extractYouTubeId(rawUrl);
  const isYouTube = backgroundAudio?.sourceType === 'youtube' || (backgroundAudio?.sourceType !== 'audio' && Boolean(ytId));

  // Sync volume & muted state with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MUTED_KEY, String(isMuted));
    } catch {}
  }, [isMuted]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_VOL_KEY, String(volume));
    } catch {}
  }, [volume]);

  // Handle HTML5 Audio Player
  useEffect(() => {
    if (isYouTube) {
      if (audioRef.current) audioRef.current.pause();
      return;
    }

    if (!backgroundAudio?.enabled || !rawUrl) {
      if (audioRef.current) audioRef.current.pause();
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = backgroundAudio.loop ?? true;
    audio.muted = isMuted;
    audio.volume = isMuted ? 0 : Math.max(0, Math.min(1, volume / 100));

    const handlePlayEvent = () => {
      setIsPlaying(true);
      setIsLoaded(true);
    };
    const handlePauseEvent = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlayEvent);
    audio.addEventListener('pause', handlePauseEvent);

    const startAudioPlayback = () => {
      audio.muted = isMuted;
      audio.volume = isMuted ? 0 : Math.max(0, Math.min(1, volume / 100));
      const promise = audio.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            setIsPlaying(true);
            setIsLoaded(true);
          })
          .catch(() => {
            // Autoplay restricted by browser: start playing muted so track streams
            audio.muted = true;
            audio.play().then(() => {
              setIsPlaying(true);
              setIsLoaded(true);
            }).catch(() => {});

            // Unmute on first user activation anywhere on window
            const unlockSound = () => {
              if (audioRef.current && !isMuted) {
                audioRef.current.muted = false;
                audioRef.current.volume = Math.max(0, Math.min(1, volume / 100));
                audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
              }
              removeUnlockListeners();
            };

            const removeUnlockListeners = () => {
              window.removeEventListener('click', unlockSound);
              window.removeEventListener('pointerdown', unlockSound);
              window.removeEventListener('touchstart', unlockSound);
              window.removeEventListener('keydown', unlockSound);
            };

            window.addEventListener('click', unlockSound, { once: true });
            window.addEventListener('pointerdown', unlockSound, { once: true });
            window.addEventListener('touchstart', unlockSound, { once: true });
            window.addEventListener('keydown', unlockSound, { once: true });
          });
      }
    };

    if (backgroundAudio.autoplay !== false) {
      startAudioPlayback();
    }

    return () => {
      audio.removeEventListener('play', handlePlayEvent);
      audio.removeEventListener('pause', handlePauseEvent);
    };
  }, [backgroundAudio?.enabled, isYouTube, rawUrl, backgroundAudio?.loop, backgroundAudio?.autoplay]);

  // Update HTML5 audio volume & muted state
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : Math.max(0, Math.min(1, volume / 100));
    }
  }, [volume, isMuted]);

  // Handle YouTube Audio Player
  useEffect(() => {
    if (!backgroundAudio?.enabled || !isYouTube || !ytId) {
      if (ytPlayerRef.current && typeof ytPlayerRef.current.stopVideo === 'function') {
        try {
          ytPlayerRef.current.stopVideo();
        } catch {}
      }
      return;
    }

    let isSubscribed = true;

    const initYTPlayer = () => {
      if (!window.YT || !window.YT.Player) return;

      try {
        if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
          ytPlayerRef.current.destroy();
        }

        ytPlayerRef.current = new window.YT.Player('archistudio-bg-yt-iframe', {
          height: '1',
          width: '1',
          videoId: ytId,
          playerVars: {
            autoplay: backgroundAudio.autoplay ? 1 : 0,
            loop: backgroundAudio.loop ? 1 : 0,
            playlist: ytId,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            rel: 0,
            showinfo: 0,
            playsinline: 1
          },
          events: {
            onReady: (event: any) => {
              if (!isSubscribed) return;
              setIsLoaded(true);
              const player = event.target;
              player.setVolume(volume);
              if (isMuted) {
                player.mute();
              } else {
                player.unMute();
              }

              if (backgroundAudio.autoplay !== false) {
                try {
                  player.playVideo();
                } catch {
                  try {
                    player.mute();
                    player.playVideo();
                  } catch {}
                }

                // Presence-based auto unmute & play on visitor presence
                const onVisitorPresence = () => {
                  try {
                    if (ytPlayerRef.current) {
                      if (!isMuted) {
                        ytPlayerRef.current.unMute();
                      }
                      ytPlayerRef.current.setVolume(volume);
                      ytPlayerRef.current.playVideo();
                    }
                  } catch {}
                  cleanupYTPresence();
                };

                const cleanupYTPresence = () => {
                  window.removeEventListener('pointermove', onVisitorPresence);
                  window.removeEventListener('mousemove', onVisitorPresence);
                  window.removeEventListener('scroll', onVisitorPresence);
                  window.removeEventListener('wheel', onVisitorPresence);
                  window.removeEventListener('touchstart', onVisitorPresence);
                  window.removeEventListener('keydown', onVisitorPresence);
                  window.removeEventListener('focus', onVisitorPresence);
                  window.removeEventListener('mouseenter', onVisitorPresence);
                };

                window.addEventListener('pointermove', onVisitorPresence, { passive: true, once: true });
                window.addEventListener('mousemove', onVisitorPresence, { passive: true, once: true });
                window.addEventListener('scroll', onVisitorPresence, { passive: true, once: true });
                window.addEventListener('wheel', onVisitorPresence, { passive: true, once: true });
                window.addEventListener('touchstart', onVisitorPresence, { passive: true, once: true });
                window.addEventListener('keydown', onVisitorPresence, { passive: true, once: true });
                window.addEventListener('focus', onVisitorPresence, { passive: true, once: true });
                window.addEventListener('mouseenter', onVisitorPresence, { passive: true, once: true });
              }
            },
            onStateChange: (event: any) => {
              if (!isSubscribed) return;
              // 1 = playing, 2 = paused, 0 = ended
              if (event.data === 1) {
                setIsPlaying(true);
              } else if (event.data === 2 || event.data === 0) {
                setIsPlaying(false);
                if (event.data === 0 && backgroundAudio.loop) {
                  event.target.playVideo();
                }
              }
            }
          }
        });
      } catch (err) {
        console.error('Failed to init YouTube background audio:', err);
      }
    };

    if (!window.YT) {
      const existingScript = document.getElementById('youtube-iframe-api');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.id = 'youtube-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }
      window.onYouTubeIframeAPIReady = () => {
        initYTPlayer();
      };
    } else {
      initYTPlayer();
    }

    return () => {
      isSubscribed = false;
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        try {
          ytPlayerRef.current.destroy();
        } catch {}
        ytPlayerRef.current = null;
      }
    };
  }, [backgroundAudio?.enabled, isYouTube, ytId, backgroundAudio?.autoplay, backgroundAudio?.loop]);

  // Sync YouTube Volume & Mute
  useEffect(() => {
    if (ytPlayerRef.current && typeof ytPlayerRef.current.setVolume === 'function') {
      try {
        ytPlayerRef.current.setVolume(volume);
        if (isMuted) {
          ytPlayerRef.current.mute();
        } else {
          ytPlayerRef.current.unMute();
        }
      } catch {}
    }
  }, [volume, isMuted]);

  // Master Play/Pause Toggle
  const togglePlayPause = () => {
    if (isYouTube) {
      if (!ytPlayerRef.current) return;
      try {
        if (isPlaying) {
          ytPlayerRef.current.pauseVideo();
          setIsPlaying(false);
        } else {
          ytPlayerRef.current.playVideo();
          setIsPlaying(true);
        }
      } catch {}
    } else {
      if (!audioRef.current) return;
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  // Master Mute/Unmute Toggle
  const toggleMute = () => {
    setIsMuted(prev => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      if (ytPlayerRef.current) {
        try {
          if (next) ytPlayerRef.current.mute();
          else ytPlayerRef.current.unMute();
        } catch {}
      }
      return next;
    });
  };

  // If feature is disabled by admin, don't show floating controller
  if (!backgroundAudio || !backgroundAudio.enabled || !rawUrl) {
    return null;
  }

  const trackTitle = backgroundAudio.title || 'Architectural Ambient Soundscape';
  const trackArtist = backgroundAudio.artist || 'Pratik Wani Studio Experience';

  return (
    <>
      {/* Off-screen audio engine */}
      {!isYouTube ? (
        <audio
          ref={audioRef}
          src={rawUrl}
          preload="auto"
          className="hidden"
          playsInline
        />
      ) : (
        <div 
          ref={ytContainerRef} 
          className="fixed bottom-0 left-0 w-[1px] h-[1px] pointer-events-none opacity-[0.01] overflow-hidden z-[-1]" 
          aria-hidden="true"
        >
          <div id="archistudio-bg-yt-iframe" />
        </div>
      )}

      {/* Floating Audio Controller for Visitors */}
      <div 
        className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-40 select-none transition-all duration-300 font-sans"
        role="region"
        aria-label="Background Ambient Sound Controller"
      >
        {/* Minimized Chic Button */}
        {isMinimized ? (
          <button
            type="button"
            onClick={() => setIsMinimized(false)}
            title="Expand Ambient Audio Player"
            className="group flex items-center gap-2.5 px-3 py-2 rounded-full bg-[#1c1d21]/90 dark:bg-[#121316]/95 hover:bg-[#2b2b2f] text-[#f8f4ec] backdrop-blur-md border border-white/15 shadow-2xl transition cursor-pointer hover:scale-105"
          >
            <div className="relative flex items-center justify-center w-5 h-5 rounded-full bg-white/10 group-hover:bg-[#b5532a]/20">
              <Music className={`w-3 h-3 ${isPlaying && !isMuted ? 'text-[#b5532a] animate-pulse' : 'text-zinc-400'}`} />
            </div>
            <span className="text-[11px] font-display uppercase tracking-wider text-zinc-300 group-hover:text-white">
              Sound
            </span>
            {/* Equalizer animation */}
            <div className="flex items-end gap-0.5 h-3 px-0.5">
              <span className={`w-0.5 bg-[#b5532a] rounded-full transition-all duration-300 ${isPlaying && !isMuted ? 'h-3 animate-[pulse_0.8s_ease-in-out_infinite]' : 'h-1 opacity-50'}`} />
              <span className={`w-0.5 bg-[#b5532a] rounded-full transition-all duration-300 ${isPlaying && !isMuted ? 'h-2 animate-[pulse_1.2s_ease-in-out_infinite]' : 'h-1 opacity-50'}`} />
              <span className={`w-0.5 bg-[#b5532a] rounded-full transition-all duration-300 ${isPlaying && !isMuted ? 'h-3.5 animate-[pulse_0.6s_ease-in-out_infinite]' : 'h-1 opacity-50'}`} />
            </div>
          </button>
        ) : (
          <div className="relative flex flex-col items-start">
            {/* Expanded Popover Panel */}
            {isExpanded && (
              <div className="mb-2.5 w-64 sm:w-72 bg-[#1c1d21]/95 dark:bg-[#121316]/95 text-[#f8f4ec] backdrop-blur-xl border border-white/15 rounded-2xl p-4 shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-200">
                <div className="flex items-start justify-between gap-2 border-b border-white/10 pb-2.5 mb-3">
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase bg-[#b5532a]/20 text-[#e07a4a] border border-[#b5532a]/30 mb-1">
                      <Sparkles className="w-2.5 h-2.5" />
                      {isYouTube ? 'YouTube Ambient Stream' : 'Curated Studio Audio'}
                    </span>
                    <h4 className="font-display font-medium text-xs sm:text-sm text-white truncate" title={trackTitle}>
                      {trackTitle}
                    </h4>
                    <p className="text-[11px] text-zinc-400 truncate font-light" title={trackArtist}>
                      {trackArtist}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsExpanded(false)}
                    className="p-1 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
                    title="Close Details"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Volume Slider Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-zinc-300">
                    <span className="font-display uppercase tracking-wider text-[10px] text-zinc-400">
                      Volume Control
                    </span>
                    <span className="font-mono text-[10px] text-zinc-300">
                      {isMuted ? 'Muted' : `${volume}%`}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                      title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4 text-red-400" />
                      ) : volume < 50 ? (
                        <Volume1 className="w-4 h-4 text-zinc-200" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-zinc-200" />
                      )}
                    </button>

                    <input
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={isMuted ? 0 : volume}
                      onChange={(e) => {
                        const newVol = parseInt(e.target.value, 10);
                        setVolume(newVol);
                        if (isMuted && newVol > 0) setIsMuted(false);
                      }}
                      className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#b5532a]"
                    />
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[10px] text-zinc-400">
                  <span className="flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-500'}`} />
                    {isPlaying ? 'Live Background Sound' : 'Paused by Visitor'}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsExpanded(false);
                      setIsMinimized(true);
                    }}
                    className="hover:text-white underline cursor-pointer"
                  >
                    Minimize
                  </button>
                </div>
              </div>
            )}

            {/* Floating Pill Dock */}
            <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full bg-[#1c1d21]/95 dark:bg-[#121316]/95 text-[#f8f4ec] backdrop-blur-md border border-white/15 shadow-2xl hover:border-white/25 transition max-w-[280px] sm:max-w-xs">
              {/* Play / Pause Toggle Button */}
              <button
                type="button"
                onClick={togglePlayPause}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 hover:bg-[#b5532a] text-white flex items-center justify-center transition cursor-pointer shrink-0 shadow-xs active:scale-95"
                title={isPlaying ? 'Pause Background Audio' : 'Play Background Audio'}
                aria-label={isPlaying ? 'Pause Background Audio' : 'Play Background Audio'}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                )}
              </button>

              {/* Animated Soundwave & Title */}
              <button
                type="button"
                onClick={() => setIsExpanded(prev => !prev)}
                className="flex items-center gap-2 min-w-0 text-left cursor-pointer group pr-1"
                title="Click to adjust volume & view track details"
              >
                {/* Equalizer Wave */}
                <div className="flex items-end gap-0.5 h-3.5 shrink-0 px-0.5">
                  <span className={`w-0.5 bg-[#e07a4a] rounded-full transition-all duration-300 ${isPlaying && !isMuted ? 'h-3.5 animate-[pulse_0.7s_ease-in-out_infinite]' : 'h-1 opacity-40'}`} />
                  <span className={`w-0.5 bg-[#e07a4a] rounded-full transition-all duration-300 ${isPlaying && !isMuted ? 'h-2 animate-[pulse_1.1s_ease-in-out_infinite]' : 'h-1 opacity-40'}`} />
                  <span className={`w-0.5 bg-[#e07a4a] rounded-full transition-all duration-300 ${isPlaying && !isMuted ? 'h-3 animate-[pulse_0.5s_ease-in-out_infinite]' : 'h-1 opacity-40'}`} />
                  <span className={`w-0.5 bg-[#e07a4a] rounded-full transition-all duration-300 ${isPlaying && !isMuted ? 'h-2.5 animate-[pulse_0.9s_ease-in-out_infinite]' : 'h-1 opacity-40'}`} />
                </div>

                <div className="min-w-0">
                  <div className="text-[10px] sm:text-[11px] font-display font-medium text-white truncate max-w-[100px] sm:max-w-[130px] group-hover:text-[#e07a4a] transition">
                    {trackTitle}
                  </div>
                  <div className="text-[9px] text-zinc-400 font-mono flex items-center gap-1">
                    <span>{isPlaying && !isMuted ? 'Playing' : isMuted ? 'Muted' : 'Paused'}</span>
                    <span className="text-zinc-600">·</span>
                    <span>{isMuted ? '0%' : `${volume}%`}</span>
                  </div>
                </div>
              </button>

              {/* Quick Mute Toggle */}
              <button
                type="button"
                onClick={toggleMute}
                className="p-1 sm:p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition cursor-pointer shrink-0"
                title={isMuted ? 'Unmute Sound' : 'Mute Sound'}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-red-400" />
                ) : volume < 50 ? (
                  <Volume1 className="w-3.5 h-3.5" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
              </button>

              {/* Expand Slider Toggle */}
              <button
                type="button"
                onClick={() => setIsExpanded(prev => !prev)}
                className={`p-1 sm:p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition cursor-pointer shrink-0 ${isExpanded ? 'bg-white/15 text-white' : ''}`}
                title="Sound Settings"
              >
                <Sliders className="w-3 h-3" />
              </button>

              {/* Minimize to tiny pill */}
              <button
                type="button"
                onClick={() => {
                  setIsExpanded(false);
                  setIsMinimized(true);
                }}
                className="p-1 rounded-full text-zinc-500 hover:text-zinc-300 hover:bg-white/5 transition cursor-pointer shrink-0"
                title="Minimize player"
              >
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
