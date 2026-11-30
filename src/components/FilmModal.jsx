import { useEffect, useState } from 'react';
import { Calendar, Film, MapPin, Pause, Play, Sparkles, X } from 'lucide-react';

export default function FilmModal({ film, onClose, onInquire }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [frameIndex, setFrameIndex] = useState(0);
  const [progress, setProgress] = useState(8);

  useEffect(() => {
    if (!film) return undefined;
    setIsPlaying(true);
    setFrameIndex(0);
    setProgress(8);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [film, onClose]);

  useEffect(() => {
    if (!film || !isPlaying) return undefined;

    const framesCount = film.frames?.length || 1;
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 1.25;
      });
    }, 150);

    const frameTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % framesCount);
    }, 3600);

    return () => {
      clearInterval(progressTimer);
      clearInterval(frameTimer);
    };
  }, [film, isPlaying]);

  if (!film) return null;

  const frames = film.frames?.length ? film.frames : [film.coverSrc];
  const currentStill = frames[frameIndex % frames.length];

  const totalSeconds = film.durationSeconds || 198;
  const elapsedSeconds = Math.floor((progress / 100) * totalSeconds);
  const formatTime = (secs) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0B0A]/95 p-4 sm:p-8 backdrop-blur-md animate-modal-reveal"
      role="dialog"
      aria-modal="true"
      aria-label={`Film preview: ${film.title}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl overflow-hidden rounded-sm border border-[#2C2723] bg-[#11100F] text-[#F5EFE6] shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-[#F7F4EF]/10 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <Film className="h-4 w-4 text-[#C4A46D]" strokeWidth={1.5} />
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C4A46D]">
              4K Wedding Cinema Preview
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn-icon-luxury group inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F4EF]/20 text-[#F7F4EF] hover:border-[#C4A46D] hover:text-[#C4A46D]"
            aria-label="Close film preview"
          >
            <X className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" strokeWidth={1.5} />
          </button>
        </div>

        {/* 16:9 Cinema Frame */}
        <div className="relative aspect-video w-full overflow-hidden bg-black">
          <img
            key={currentStill}
            src={currentStill}
            alt={film.title}
            className={`h-full w-full object-cover transition-opacity duration-1000 ${
              isPlaying ? 'animate-ken-burns opacity-95' : 'opacity-80'
            }`}
          />

          {/* Subtle Cinema Letterbox Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161514]/90 via-transparent to-[#161514]/45" />

          {/* Top Left Technical Badge */}
          <div className="absolute left-3 top-3 sm:left-5 sm:top-5 flex items-center gap-2 rounded-full border border-[#F7F4EF]/20 bg-[#161514]/70 px-2.5 py-1 sm:px-3 text-[9px] sm:text-[10px] tracking-[0.16em] uppercase text-[#F7F4EF]/85 backdrop-blur-sm">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#B5654D]" />
            <span>4K Reel · {film.tag}</span>
          </div>

          {/* Center Play/Pause Overlay */}
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="group absolute inset-0 flex items-center justify-center cursor-pointer focus:outline-none"
            aria-label={isPlaying ? 'Pause preview reel' : 'Play preview reel'}
          >
            <span
              className={`flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-[#F7F4EF]/45 bg-[#161514]/65 text-[#F7F4EF] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#C4A46D] group-hover:bg-[#B5654D] ${
                isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />
              ) : (
                <Play className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6 fill-current" strokeWidth={1.5} />
              )}
            </span>
          </button>

          {/* Bottom Scrubber & Reel Controls */}
          <div className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-8 sm:px-7">
            <div className="flex items-center justify-between gap-4 text-xs text-[#F7F4EF]/85 mb-2.5">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase hover:text-[#C4A46D] cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.6} />
                      <span>Play</span>
                    </>
                  )}
                </button>
                <span className="text-[#F7F4EF]/40">•</span>
                <span className="font-mono text-[11px] text-[#F7F4EF]/75">
                  {formatTime(elapsedSeconds)} / {film.duration}
                </span>
              </div>

              {/* Still Selector Pills */}
              <div className="hidden sm:flex items-center gap-1.5">
                {frames.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setFrameIndex(idx);
                      setProgress(((idx + 1) / frames.length) * 100 - 15);
                    }}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === frameIndex % frames.length
                        ? 'w-6 bg-[#C4A46D]'
                        : 'w-2 bg-[#F7F4EF]/35 hover:bg-[#F7F4EF]/65'
                    }`}
                    aria-label={`Jump to chapter ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <div
              className="h-1 w-full cursor-pointer overflow-hidden rounded-full bg-[#F7F4EF]/20"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
                setProgress(pct);
                setFrameIndex(Math.min(frames.length - 1, Math.floor((pct / 100) * frames.length)));
              }}
            >
              <div
                className="h-full bg-[#B5654D] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Film Story Metadata + CTA */}
        <div className="flex flex-col gap-5 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F7F4EF]">
              {film.title}
            </h3>
            <p className="mt-1.5 max-w-2xl text-sm text-[#F7F4EF]/70">{film.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#C4A46D]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
                {film.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                {film.cameraNote}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onInquire();
            }}
            className="btn-luxury-primary group shrink-0 px-6 py-3"
          >
            <Calendar
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110"
              strokeWidth={1.6}
            />
            <span>Book Film Crew</span>
          </button>
        </div>
      </div>
    </div>
  );
}
