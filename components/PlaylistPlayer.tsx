"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { Pin, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";
import { playlistTracks } from "@/data/playlist";

const PLAYLIST_IMAGE_SRC = "/photos/music.jpeg";

/** Çubuklar hep görünür; şarkı çalarken hareket eder, durunca durur. */
function SoundWave({ active }: { active: boolean }) {
  return (
    <div className="flex h-6 items-end justify-center gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className={cn("w-1 rounded-full bg-accent min-h-[4px]", active && "animate-sound-bar")}
          style={{ animationDelay: `${i * 0.1}s`, height: active ? "100%" : "4px" }}
        />
      ))}
    </div>
  );
}

export function PlaylistPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pendingPlayRef = useRef(false);
  const tracks = playlistTracks;
  const hasTracks = tracks.length > 0;
  const currentTrack = hasTracks ? tracks[currentIndex] : null;

  const playCurrent = useCallback(() => {
    if (!videoRef.current || !currentTrack) return;
    videoRef.current.src = currentTrack.src;
    videoRef.current.load();
    pendingPlayRef.current = true;
  }, [currentTrack]);

  const stopCurrent = useCallback(() => {
    if (!videoRef.current) return;
    videoRef.current.pause();
    pendingPlayRef.current = false;
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (!hasTracks) return;
    if (isPlaying) stopCurrent();
    else playCurrent();
  }, [hasTracks, isPlaying, stopCurrent, playCurrent]);

  const onCanPlay = useCallback(() => {
    if (pendingPlayRef.current && videoRef.current) {
      videoRef.current.play().catch(() => {});
      pendingPlayRef.current = false;
      setIsPlaying(true);
    }
  }, []);

  const onEnded = useCallback(() => {
    setCurrentIndex((i) => (i + 1) % tracks.length);
  }, [tracks.length]);

  useEffect(() => {
    if (!currentTrack) return;
    if (isPlaying) {
      if (videoRef.current?.src !== currentTrack.src) {
        videoRef.current!.src = currentTrack.src;
        videoRef.current!.load();
        pendingPlayRef.current = true;
      }
    }
  }, [currentIndex, currentTrack, isPlaying]);

  const goPrev = () => setCurrentIndex((i) => (i - 1 + tracks.length) % tracks.length);
  const goNext = () => setCurrentIndex((i) => (i + 1) % tracks.length);

  return (
    <div className="relative w-full max-w-[320px] overflow-hidden rounded-2xl border border-border bg-paper shadow-paper">
      <span className="absolute -top-1 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-accent" aria-hidden>
        <Pin className="h-5 w-5 md:h-6 md:w-6" />
      </span>
      <div className="p-4 pt-6">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
          <Image
            src={PLAYLIST_IMAGE_SRC}
            alt="Bizim playlist"
            fill
            className="object-cover"
            sizes="320px"
            unoptimized
          />
        </div>
        <p className="mt-2 font-display text-sm font-medium text-foreground">Playlist</p>
        <p className="text-xs text-foreground/60">Bu sefer tek söyleyen ve tek dinleyen var…</p>

        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition hover:bg-muted"
            aria-label="Önceki"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white transition hover:bg-accent/90"
            aria-label={isPlaying ? "Duraklat" : "Oynat"}
          >
            {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={goNext}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition hover:bg-muted"
            aria-label="Sonraki"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {currentTrack && (
          <div className="mt-3 flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2">
            <SoundWave active={isPlaying} />
            <span className="min-w-0 flex-1 truncate text-xs text-foreground">{currentTrack.title}</span>
          </div>
        )}
      </div>

      <video
        ref={videoRef}
        className="hidden"
        onCanPlay={onCanPlay}
        onEnded={onEnded}
        playsInline
        preload="metadata"
      />
    </div>
  );
}
