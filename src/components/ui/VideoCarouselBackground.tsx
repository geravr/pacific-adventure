"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type VideoSource = {
  src: string;
  type?: string;
};

type Props = {
  videos: VideoSource[];
  intervalMs?: number;
  placeholderImageSrc: string;
  className?: string;
  onIndexChange?: (index: number) => void;
};

export default function VideoCarouselBackground({
  videos,
  intervalMs = 4000,
  placeholderImageSrc,
  className,
  onIndexChange,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const loadedSetRef = useRef<Set<number>>(new Set());

  // Inicia carrusel cuando listo
  useEffect(() => {
    if (!isReady) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % videos.length);
    }, intervalMs);
    return () => clearInterval(interval);
  }, [isReady, videos.length, intervalMs]);

  // Reporta cambios de índice
  useEffect(() => {
    onIndexChange?.(currentIndex);
  }, [currentIndex, onIndexChange]);

  // Marcar listo cuando los videos puedan reproducirse
  useEffect(() => {
    const loadedSet = loadedSetRef.current;
    const handlers: Array<{ cleanup: () => void }> = [];

    videoRefs.current.forEach((v, idx) => {
      if (!v) return;
      const markReady = () => {
        if (!loadedSet.has(idx)) {
          loadedSet.add(idx);
          if (loadedSet.size === videos.length) {
            setIsReady(true);
          }
        }
      };
      const onCanPlay = () => markReady();
      const onCanPlayThrough = () => markReady();
      const onLoadedData = () => markReady();
      v.addEventListener("canplay", onCanPlay);
      v.addEventListener("canplaythrough", onCanPlayThrough);
      v.addEventListener("loadeddata", onLoadedData);
      if (v.readyState >= 2) {
        markReady();
      }
      handlers.push({
        cleanup: () => {
          v.removeEventListener("canplay", onCanPlay);
          v.removeEventListener("canplaythrough", onCanPlayThrough);
          v.removeEventListener("loadeddata", onLoadedData);
        },
      });
    });

    return () => handlers.forEach((h) => h.cleanup());
    // videos length only used for size; refs set once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [videos.length]);

  // Reiniciar video activo al cambiar índice
  useEffect(() => {
    const v = videoRefs.current[currentIndex];
    if (!v) return;
    const restart = () => {
      try {
        v.pause();
        v.currentTime = 0;
        const playPromise = v.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.catch(() => {});
        }
      } catch {}
    };
    if (v.readyState > 0) restart();
    else {
      const onLoaded = () => {
        restart();
        v.removeEventListener("loadedmetadata", onLoaded);
      };
      v.addEventListener("loadedmetadata", onLoaded);
      return () => v.removeEventListener("loadedmetadata", onLoaded);
    }
  }, [currentIndex]);

  return (
    <div className={className ?? "absolute inset-0 overflow-hidden"}>
      {/* Videos */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {videos.map((video, idx) => (
          <video
            key={video.src}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 scale-[1.05] ${
              currentIndex === idx ? "opacity-100" : "opacity-0"
            }`}
            src={video.src}
            autoPlay
            loop
            muted
            preload="auto"
            playsInline
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
          />
        ))}
      </div>

      {/* Imagen de espera */}
      {!isReady && (
        <div className="absolute inset-0 z-[1] overflow-hidden">
          <div className="relative w-full h-full">
            <Image
              src={placeholderImageSrc}
              alt="Hero placeholder"
              fill
              priority
              className="object-cover scale-[1.05]"
            />
          </div>
        </div>
      )}
    </div>
  );
}