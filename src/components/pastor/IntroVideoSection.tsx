"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Captions,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from "lucide-react";
import SectionFade from "@/components/common/SectionFade";

const TRANSCRIPT_URL = "/videos/pastor-intro-final.ko.vtt";
const POSTER_URL = "/videos/pastor-intro-poster.jpg";
const PLAYBACK_RATES = [1, 1.25, 1.5, 2] as const;

type TranscriptCue = {
  start: number;
  end: number;
  text: string;
};

function parseTimecode(timecode: string) {
  const [hours, minutes, secondsWithMs] = timecode.trim().split(":");
  const [seconds, milliseconds] = secondsWithMs.split(".");

  return (
    Number(hours) * 3600 +
    Number(minutes) * 60 +
    Number(seconds) +
    Number(milliseconds) / 1000
  );
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const rest = Math.floor(seconds % 60);

  return `${minutes}:${String(rest).padStart(2, "0")}`;
}

function parseVtt(vtt: string): TranscriptCue[] {
  return vtt
    .replace(/\r/g, "")
    .split(/\n\n+/)
    .map((block) => {
      const lines = block.trim().split("\n").filter(Boolean);
      const timeLineIndex = lines.findIndex((line) => line.includes("-->"));
      if (timeLineIndex === -1) return null;

      const [startRaw, endRaw] = lines[timeLineIndex].split("-->");
      const text = lines.slice(timeLineIndex + 1).join(" ").trim();
      if (!text) return null;

      return {
        start: parseTimecode(startRaw),
        end: parseTimecode(endRaw),
        text,
      };
    })
    .filter((cue): cue is TranscriptCue => cue !== null);
}

export default function IntroVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const transcriptContainerRef = useRef<HTMLDivElement>(null);
  const cueRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hideControlsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressFrameRef = useRef<number | null>(null);
  // DOM 직접 조작용 ref — 모바일용
  const progressFillMobileRef = useRef<HTMLDivElement>(null);
  const progressThumbMobileRef = useRef<HTMLDivElement>(null);
  const progressTimeMobileRef = useRef<HTMLSpanElement>(null);
  // DOM 직접 조작용 ref — 데스크톱용
  const progressFillDesktopRef = useRef<HTMLDivElement>(null);
  const progressThumbDesktopRef = useRef<HTMLDivElement>(null);
  const progressTimeDesktopRef = useRef<HTMLSpanElement>(null);

  const [transcript, setTranscript] = useState<TranscriptCue[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mobileControlsVisible, setMobileControlsVisible] = useState(true);
  const [playbackRate, setPlaybackRate] = useState<(typeof PLAYBACK_RATES)[number]>(1.25);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultPlaybackRate = playbackRate;
      videoRef.current.playbackRate = playbackRate;
    }

    const track = videoRef.current?.textTracks?.[0];
    if (track) {
      track.mode = "showing";
    }
  }, [playbackRate]);

  useEffect(() => {
    let isMounted = true;

    fetch(TRANSCRIPT_URL)
      .then((response) => response.text())
      .then((vtt) => {
        if (isMounted) {
          setTranscript(parseVtt(vtt));
        }
      })
      .catch(() => {
        if (isMounted) {
          setTranscript([]);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    function handleFullscreenChange() {
      const nextIsFullscreen = Boolean(document.fullscreenElement);
      setIsFullscreen(nextIsFullscreen);
      if (nextIsFullscreen) {
        setMobileControlsVisible(true);
      }
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (hideControlsTimeoutRef.current) {
      clearTimeout(hideControlsTimeoutRef.current);
      hideControlsTimeoutRef.current = null;
    }

    if (!isPlaying || isFullscreen) return;

    if (mobileControlsVisible) {
      hideControlsTimeoutRef.current = setTimeout(() => {
        setMobileControlsVisible(false);
      }, 1000);
    }

    return () => {
      if (hideControlsTimeoutRef.current) {
        clearTimeout(hideControlsTimeoutRef.current);
        hideControlsTimeoutRef.current = null;
      }
    };
  }, [isPlaying, isFullscreen, mobileControlsVisible]);

  useEffect(() => {
    if (progressFrameRef.current !== null) {
      cancelAnimationFrame(progressFrameRef.current);
      progressFrameRef.current = null;
    }

    if (!isPlaying) return;

    const syncProgress = () => {
      const video = videoRef.current;
      if (!video) return;
      const t = video.currentTime;
      const d = video.duration || 0;
      const pct = d > 0 ? (t / d) * 100 : 0;
      const pctStr = `${pct}%`;

      // 모바일 컨트롤 업데이트
      if (progressFillMobileRef.current) progressFillMobileRef.current.style.width = pctStr;
      if (progressThumbMobileRef.current) progressThumbMobileRef.current.style.left = pctStr;
      if (progressTimeMobileRef.current) progressTimeMobileRef.current.textContent = formatTime(t);

      // 데스크톱 컨트롤 업데이트
      if (progressFillDesktopRef.current) progressFillDesktopRef.current.style.width = pctStr;
      if (progressThumbDesktopRef.current) progressThumbDesktopRef.current.style.left = pctStr;
      if (progressTimeDesktopRef.current) progressTimeDesktopRef.current.textContent = formatTime(t);

      // React state는 자막 동기화에만 사용 (빈도 낮음)
      setCurrentTime(t);

      progressFrameRef.current = requestAnimationFrame(syncProgress);
    };

    progressFrameRef.current = requestAnimationFrame(syncProgress);

    return () => {
      if (progressFrameRef.current !== null) {
        cancelAnimationFrame(progressFrameRef.current);
        progressFrameRef.current = null;
      }
    };
  }, [isPlaying]);

  useLayoutEffect(() => {
    if (activeIndex === null) return;

    const container = transcriptContainerRef.current;
    const cue = cueRefs.current[activeIndex];
    if (!container || !cue) return;

    const containerRect = container.getBoundingClientRect();
    const cueRect = cue.getBoundingClientRect();

    const isMobile = window.innerWidth < 1024;

    let nextScrollTop: number;
    if (isMobile) {
      // 모바일: 현재 활성화된 자막이 스크립트 박스 최상단에 오도록 스크롤 (p-3 패딩 12px 감안)
      nextScrollTop = container.scrollTop + (cueRect.top - containerRect.top) - 12;
    } else {
      // 데스크톱: 컨테이너 중앙 정렬 유지
      const containerCenter = containerRect.top + containerRect.height / 2;
      const cueCenter = cueRect.top + cueRect.height / 2;
      nextScrollTop = container.scrollTop + cueCenter - containerCenter;
    }

    container.scrollTo({
      top: Math.max(0, nextScrollTop),
      behavior: isMobile ? "smooth" : "auto",
    });
  }, [activeIndex, transcript.length]);

  function handleTimeUpdate() {
    const video = videoRef.current;
    if (!video) return;

    const currentTime = video.currentTime;
    const currentDuration = video.duration;

    if (currentDuration && currentDuration !== duration) {
      setDuration(currentDuration);
    }

    const currentIndex = transcript.findIndex(
      (cue, index) => {
        const nextCue = transcript[index + 1];
        const activeEnd = nextCue?.start ?? cue.end;

        return currentTime >= cue.start && currentTime < activeEnd;
      },
    );

    setCurrentTime(currentTime);
    setActiveIndex(currentIndex >= 0 ? currentIndex : null);
  }

  function seekToCue(cue: TranscriptCue) {
    if (!videoRef.current) return;

    videoRef.current.currentTime = cue.start;
    videoRef.current.playbackRate = playbackRate;
    void videoRef.current.play();
  }

  function handleLoadedMetadata() {
    if (!videoRef.current) return;

    videoRef.current.defaultPlaybackRate = playbackRate;
    videoRef.current.playbackRate = playbackRate;
    setDuration(videoRef.current.duration);

    const track = videoRef.current.textTracks?.[0];
    if (track) {
      // TextTrack is a browser media API; toggling subtitles requires mutating mode.
      // eslint-disable-next-line react-hooks/immutability
      track.mode = captionsEnabled ? "showing" : "disabled";
    }
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.playbackRate = playbackRate;
      void video.play();
    } else {
      video.pause();
    }
  }

  function handlePlay() {
    setIsPlaying(true);
    setMobileControlsVisible(true);
  }

  function handlePause() {
    setIsPlaying(false);
    setMobileControlsVisible(true);
  }

  function showMobileControls() {
    setMobileControlsVisible(true);
  }

  function seekBy(seconds: number) {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = Math.min(Math.max(video.currentTime + seconds, 0), video.duration || 0);
  }

  function handleSeek(value: string) {
    const video = videoRef.current;
    if (!video) return;

    const nextTime = Number(value);
    video.currentTime = nextTime;
    setCurrentTime(nextTime);

    // 멈춤 상태에서도 드래그 시 진행률 바 위치가 수동으로 즉각 갱신되도록 처리
    const d = video.duration || 0;
    const pct = d > 0 ? (nextTime / d) * 100 : 0;
    const pctStr = `${pct}%`;

    if (progressFillMobileRef.current) progressFillMobileRef.current.style.width = pctStr;
    if (progressThumbMobileRef.current) progressThumbMobileRef.current.style.left = pctStr;
    if (progressTimeMobileRef.current) progressTimeMobileRef.current.textContent = formatTime(nextTime);

    if (progressFillDesktopRef.current) progressFillDesktopRef.current.style.width = pctStr;
    if (progressThumbDesktopRef.current) progressThumbDesktopRef.current.style.left = pctStr;
    if (progressTimeDesktopRef.current) progressTimeDesktopRef.current.textContent = formatTime(nextTime);
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  }

  function toggleCaptions() {
    const video = videoRef.current;
    if (!video) return;

    const nextEnabled = !captionsEnabled;
    const track = video.textTracks?.[0];
    if (track) {
      // TextTrack is a browser media API; toggling subtitles requires mutating mode.
      // eslint-disable-next-line react-hooks/immutability
      track.mode = nextEnabled ? "showing" : "disabled";
    }
    setCaptionsEnabled(nextEnabled);
  }

  function cyclePlaybackRate() {
    const currentIndex = PLAYBACK_RATES.indexOf(playbackRate);
    const nextRate = PLAYBACK_RATES[(currentIndex + 1) % PLAYBACK_RATES.length];
    const video = videoRef.current;

    if (video) {
      video.defaultPlaybackRate = nextRate;
      video.playbackRate = nextRate;
    }

    setPlaybackRate(nextRate);
  }

  function handleVolumeChange() {
    const video = videoRef.current;
    if (!video) return;

    setVolume(video.volume);
    setIsMuted(video.muted || video.volume === 0);
  }

  function handleVolumeSliderChange(value: number) {
    const video = videoRef.current;
    if (!video) return;

    video.volume = value;
    if (value > 0 && video.muted) {
      video.muted = false;
    }
  }

  function enterFullscreen() {
    const video = videoRef.current;
    if (!video) return;

    const mobileVideo = video as HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    };

    if (video.requestFullscreen) {
      void video.requestFullscreen();
      return;
    }

    mobileVideo.webkitEnterFullscreen?.();
  }

  const controlButtonClass =
    "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-brand-gold/55 bg-white/80 text-brand-navy shadow-sm transition-colors hover:bg-brand-gold hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:bg-[#32221A] dark:text-brand-grey dark:hover:bg-brand-gold dark:hover:text-brand-navy";
  const playButtonClass =
    "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-brand-gold/55 bg-brand-gold/20 text-[#4A2B1B] shadow-sm transition-colors hover:bg-brand-gold/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold dark:bg-brand-gold/20 dark:text-[#D8B98A] dark:hover:bg-brand-gold/30";

  function renderVideoControls(className = "", isOverlay = false, isMobile = false) {
    const controlsContainerClass = isOverlay
      ? "rounded-xl border border-white/15 bg-black/70 p-2.5 shadow-lg backdrop-blur-md"
      : "rounded-2xl border border-brand-gold/40 bg-brand-beige/70 p-4 shadow-sm dark:bg-[#20140D]";
    const timeTextClass = isOverlay
      ? "text-white/75"
      : "text-brand-navy-light/70 dark:text-brand-grey/70";
    const buttonClass = isOverlay
      ? "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/15 text-white shadow-sm transition-colors hover:bg-brand-gold hover:text-[#4A2B1B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
      : controlButtonClass;
    const primaryButtonClass = isOverlay
      ? "inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-brand-gold/55 bg-brand-gold/30 text-[#F1D7B0] shadow-sm transition-colors hover:bg-brand-gold/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
      : playButtonClass;
    const iconSize = isOverlay ? 15 : 17;
    const playIconSize = isOverlay ? 16 : 18;

    const fillRef = isMobile ? progressFillMobileRef : progressFillDesktopRef;
    const thumbRef = isMobile ? progressThumbMobileRef : progressThumbDesktopRef;
    const timeRef = isMobile ? progressTimeMobileRef : progressTimeDesktopRef;

    return (
      <div className={`${controlsContainerClass} ${className}`}>
        {/* 커스텀 progress bar — lineage shimmer 효과 적용 */}
        <div className="pastor-progress-wrap">
          {/* 실제 시각 표현 — width/left는 rAF DOM 직접 조작 */}
          <div className="pastor-progress-track">
            <div
              ref={fillRef}
              className="pastor-progress-fill"
              style={{ width: "0%" }}
            />
            {/* thumb */}
            <div
              ref={thumbRef}
              className="pastor-progress-thumb"
              style={{ left: "0%" }}
            />
          </div>
          {/* 투명 input — 클릭/드래그 상호작용용 */}
          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={currentTime}
            onChange={(event) => handleSeek(event.target.value)}
            className="pastor-progress-input"
            aria-label="영상 재생 위치"
          />
        </div>

        <div className={`mt-2 flex items-center justify-between gap-3 text-[10px] font-semibold sm:text-[11px] ${timeTextClass}`}>
          <span ref={timeRef}>{formatTime(currentTime)}</span>
          <span>{playbackRate}x</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className={isOverlay ? "mt-3 grid grid-cols-7 gap-1.5 sm:gap-2" : "mt-3 flex items-center justify-between gap-1.5 sm:gap-2"}>
          <button
            type="button"
            onClick={() => seekBy(-10)}
            className={buttonClass}
            title="10초 뒤로"
            aria-label="10초 뒤로"
          >
            <RotateCcw size={iconSize} />
          </button>
          <button
            type="button"
            onClick={togglePlayback}
            className={primaryButtonClass}
            title={isPlaying ? "일시정지" : "재생"}
            aria-label={isPlaying ? "일시정지" : "재생"}
          >
            {isPlaying ? <Pause size={playIconSize} /> : <Play size={playIconSize} />}
          </button>
          <button
            type="button"
            onClick={() => seekBy(10)}
            className={buttonClass}
            title="10초 앞으로"
            aria-label="10초 앞으로"
          >
            <RotateCw size={iconSize} />
          </button>
          <button
            type="button"
            onClick={cyclePlaybackRate}
            className={`${buttonClass} text-[10px] font-bold sm:text-[11px]`}
            title="재생 속도 변경"
            aria-label={`재생 속도 변경, 현재 ${playbackRate}배속`}
          >
            {playbackRate}x
          </button>
          <div className="flex items-center gap-1 group/volume justify-center">
            <button
              type="button"
              onClick={toggleMute}
              className={buttonClass}
              title={isMuted ? "소리 켜기" : "음소거"}
              aria-label={isMuted ? "소리 켜기" : "음소거"}
            >
              {isMuted ? <VolumeX size={iconSize} /> : <Volume2 size={iconSize} />}
            </button>
            {!isOverlay && (
              <div className="w-0 overflow-hidden transition-all duration-300 group-hover/volume:w-20 flex items-center">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(event) => handleVolumeSliderChange(Number(event.target.value))}
                  className="w-16 h-1 accent-brand-gold cursor-pointer mx-1"
                  aria-label="음량 조절"
                />
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={toggleCaptions}
            className={`${buttonClass} ${captionsEnabled ? "bg-brand-gold/15 text-brand-gold dark:bg-brand-gold dark:text-brand-navy" : ""}`}
            title={captionsEnabled ? "자막 끄기" : "자막 켜기"}
            aria-label={captionsEnabled ? "자막 끄기" : "자막 켜기"}
          >
            <Captions size={playIconSize} />
          </button>
          {isOverlay && (
            <button
              type="button"
              onClick={enterFullscreen}
              className={buttonClass}
              title="전체화면"
              aria-label="전체화면"
            >
              <Maximize2 size={iconSize} />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <section id="intro-video" className="relative py-24 px-6 md:px-12 bg-white dark:bg-[#2A1B12] scroll-mt-28">
      <SectionFade light="255 255 255" dark="42 27 18" position="top" />
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-12"
        >
          <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Introduction</span>
          <h2 className="text-3xl font-bold text-brand-navy dark:text-white mt-2">교회 및 목회 방향 안내 영상</h2>
          <div className="h-1 w-8 bg-brand-gold mt-4"></div>
          <p className="text-brand-navy-light/80 dark:text-brand-grey/80 text-sm md:text-base mt-6 leading-relaxed font-light">
            분당한마음개혁교회의 목회적, 신앙적 방향과 중심을 담은 담임목사님의 소개 영상입니다. 바른 개혁신학의 전통 위에서 참된 교회를 세워가며, 오직 성경을 가르치겠다는 목사님의 목회 철학을 만나보실 수 있습니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="w-full max-w-[360px] mx-auto lg:mx-0"
          >
            <div
              className="relative"
              onClick={showMobileControls}
              role="presentation"
            >
              <video
                ref={videoRef}
                onClick={togglePlayback}
                className="w-full aspect-[9/16] cursor-pointer rounded-2xl bg-black object-cover shadow-lg border border-brand-gold/40"
                crossOrigin="anonymous"
                playsInline
                preload="metadata"
                poster={POSTER_URL}
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onPlay={handlePlay}
                onPause={handlePause}
                onVolumeChange={handleVolumeChange}
              >
                <source src="https://pub-c138ffdb7b314ceab80e72ed0a2178a6.r2.dev/videos/pastor-intro-final.mp4" type="video/mp4" />
                <track
                  kind="subtitles"
                  src={TRANSCRIPT_URL}
                  srcLang="ko"
                  label="한국어"
                  default
                />
              </video>
              {renderVideoControls(
                `absolute inset-x-3 bottom-3 transition-opacity duration-200 lg:hidden ${
                  mobileControlsVisible ? "opacity-100" : "pointer-events-none opacity-0"
                }`,
                true,
                true,
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            <div
              data-glass
              className="relative h-[420px] lg:h-[500px] rounded-2xl bg-[#F1E4D3] dark:bg-[#4A3527]/75 backdrop-blur-xl backdrop-saturate-150 border border-brand-gold/55 dark:border-white/12 ring-1 ring-inset ring-brand-gold/35 dark:ring-white/8 shadow-[0_10px_30px_rgba(88,63,47,0.12)] overflow-hidden"
            >
              <div
                ref={transcriptContainerRef}
                className="h-full overflow-y-auto p-3 custom-scrollbar"
              >
                <div className="flex flex-col gap-2">
                  {transcript.map((cue, index) => {
                    const isActive = activeIndex === index;

                    return (
                      <button
                        key={`${cue.start}-${cue.end}`}
                        ref={(node) => {
                          cueRefs.current[index] = node;
                        }}
                        type="button"
                        data-active-transcript-cue={isActive ? "true" : "false"}
                        onClick={() => seekToCue(cue)}
                        className={`text-left rounded-xl px-4 py-3 transition-colors duration-200 ${
                          isActive
                            ? "bg-brand-gold text-white shadow-sm dark:text-[#4A2B1B]"
                            : "text-brand-navy-light/80 hover:bg-white/80 dark:text-brand-grey/80 dark:hover:bg-white/10"
                        }`}
                      >
                        <span className={`block text-[11px] font-semibold mb-1 ${isActive ? "text-white/75 dark:text-[#5A341F]" : "text-brand-gold"}`}>
                          {formatTime(cue.start)}
                        </span>
                        <span className="block text-sm md:text-[15px] leading-relaxed">
                          {cue.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {renderVideoControls("hidden lg:block", false, false)}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
