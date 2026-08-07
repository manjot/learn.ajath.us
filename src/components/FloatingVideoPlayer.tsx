"use client";

import React, { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export default function FloatingVideoPlayer({ videoId, title }: { videoId: string; title: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFloating, setIsFloating] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // If the container is out of view, float it.
        setIsFloating(!entry.isIntersecting);
      },
      {
        rootMargin: "-100px 0px 0px 0px", // adjust based on header height
        threshold: 0,
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  if (isClosed && isFloating) {
    // If closed while floating, we don't render the floating player
    // but we still need the placeholder to not collapse layout.
    // However, when they scroll back up, we might want to un-close?
    // Let's reset isClosed if it stops floating.
  }

  // Effect to reset isClosed when it comes back into view
  useEffect(() => {
    if (!isFloating) {
      setIsClosed(false);
    }
  }, [isFloating]);

  return (
    <div className="relative w-full aspect-video rounded-xl mb-12" ref={containerRef}>
      {/* 
        We use a portal-like or CSS-based approach to keep the iframe mounted.
        Actually, we can just apply fixed positioning to a wrapper div 
        when isFloating is true and isClosed is false.
      */}
      <div 
        className={
          isFloating && !isClosed
            ? "fixed top-24 right-8 w-80 aspect-video z-50 animate-in fade-in slide-in-from-bottom-4 duration-300"
            : isFloating && isClosed
            ? "hidden"
            : "absolute inset-0 w-full h-full"
        }
      >
        {isFloating && !isClosed && (
          <button 
            onClick={() => setIsClosed(true)}
            className="absolute -top-3 -right-3 w-8 h-8 bg-white border border-gray-200 shadow-md hover:bg-gray-50 text-gray-700 rounded-full flex items-center justify-center z-10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <div className="w-full h-full rounded-xl overflow-hidden shadow-2xl border border-gray-200 bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}
