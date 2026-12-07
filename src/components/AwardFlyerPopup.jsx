import React, { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight, X, Sparkles } from "lucide-react";
import { promotionalFlyers } from "../data/promotionalFlyers";

/**
 * Stacked Flyer Carousel Modal Popup for KLS VDIT Homepage
 * 
 * Features:
 * - Snug, tightly-fitted card container with zero wasted side letterbox/black bars.
 * - Layered physical deck-of-cards stack effect (Center active + Left/Right visible behind).
 * - Smooth Left -> Right transition animation (850ms ease-in-out).
 * - Automatic 4-second cycling with hover pause/resume.
 * - Interactive left/right arrow controls, pagination dots, and direct card click.
 * - Touch swipe support for mobile devices.
 * - Accessible, keyboard controllable (Esc, ArrowLeft, ArrowRight) with body scroll locking.
 */

const TRANSITION_DURATION_MS = 850;
const AUTOPLAY_INTERVAL_MS = 4000;

const AwardFlyerPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Touch swipe handling
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const animationTimerRef = useRef(null);

  const flyers = promotionalFlyers && promotionalFlyers.length > 0 ? promotionalFlyers : [];
  const totalFlyers = flyers.length;

  // Open modal shortly after homepage mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  // Lock background body scroll while popup is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Navigate to Next flyer (Slides Left -> Right flow)
  const nextFlyer = useCallback(() => {
    if (totalFlyers <= 1) return;
    setIsAnimating(true);
    // Advancing in Left->Right direction: active card slides rightward, incoming card arrives from left/deck
    setCurrentIndex((prev) => (prev - 1 + totalFlyers) % totalFlyers);
    
    if (animationTimerRef.current) clearTimeout(animationTimerRef.current);
    animationTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, TRANSITION_DURATION_MS);
  }, [totalFlyers]);

  // Navigate to Previous flyer (Slides Right -> Left flow)
  const prevFlyer = useCallback(() => {
    if (totalFlyers <= 1) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % totalFlyers);
    
    if (animationTimerRef.current) clearTimeout(animationTimerRef.current);
    animationTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, TRANSITION_DURATION_MS);
  }, [totalFlyers]);

  const goToFlyer = useCallback((index) => {
    if (index === currentIndex || totalFlyers <= 1) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    if (animationTimerRef.current) clearTimeout(animationTimerRef.current);
    animationTimerRef.current = setTimeout(() => {
      setIsAnimating(false);
    }, TRANSITION_DURATION_MS);
  }, [currentIndex, totalFlyers]);

  const closePopup = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Autoplay timer with pause on hover
  useEffect(() => {
    if (!isOpen || isHovered || totalFlyers <= 1) return;

    const interval = setInterval(() => {
      nextFlyer();
    }, AUTOPLAY_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isOpen, isHovered, totalFlyers, nextFlyer]);

  // Keyboard controls
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closePopup();
      } else if (e.key === "ArrowRight") {
        nextFlyer();
      } else if (e.key === "ArrowLeft") {
        prevFlyer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closePopup, nextFlyer, prevFlyer]);

  // Touch gesture handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diffX = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 40;
    if (Math.abs(diffX) > minSwipeDistance) {
      if (diffX > 0) {
        prevFlyer();
      } else {
        nextFlyer();
      }
    }
  };

  if (!isOpen || totalFlyers === 0) return null;

  return (
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden select-none"
      role="dialog"
      aria-modal="true"
      aria-label="KLS VDIT Special Announcements & Institutional Awards"
      onClick={closePopup}
    >
      {/* Semi-transparent dark overlay with modern blur */}
      <div 
        className="absolute inset-0 bg-black/75 backdrop-blur-md transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Close button at top right of the viewport */}
      <button
        type="button"
        onClick={closePopup}
        aria-label="Close promotional popup"
        className="fixed top-3 right-3 sm:top-5 sm:right-5 z-[100000] flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/70 hover:bg-black/95 text-white/90 hover:text-white border border-white/20 shadow-2xl backdrop-blur-md transition-all duration-200 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
      >
        <X className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Main Popup Modal Content */}
      <div
        className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center justify-center pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Top Badge */}
        <div className="mb-2 sm:mb-2.5 flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/40 backdrop-blur-md border border-amber-400/30 text-amber-300 text-xs sm:text-[13px] font-medium tracking-wide shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>KLS VDIT Announcements</span>
        </div>

        {/* Stacked Cards Deck Area */}
        <div 
          className="relative w-full flex items-center justify-center py-1 sm:py-2"
          style={{ height: "min(76vh, 620px)" }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {flyers.map((flyer, index) => {
            // Calculate shortest circular difference from currentIndex
            let diff = (index - currentIndex) % totalFlyers;
            if (diff > totalFlyers / 2) diff -= totalFlyers;
            if (diff < -totalFlyers / 2) diff += totalFlyers;

            const isCenter = diff === 0;
            const isRight1 = diff === 1;
            const isLeft1 = diff === -1;
            const isRight2 = diff === 2;
            const isLeft2 = diff === -2;

            // Compute stacking transform, opacity, scale, and zIndex for pure flat rectangular deck cards
            let transform = "scale(0.7) translateY(24px)";
            let opacity = 0;
            let zIndex = 0;
            let pointerEvents = "none";
            let cursor = "default";
            let filter = "none";

            if (isCenter) {
              transform = "translateX(0%) scale(1) translateY(0)";
              opacity = 1;
              zIndex = 30;
              pointerEvents = "auto";
              cursor = flyer.externalLink || flyer.link ? "pointer" : "default";
              filter = "drop-shadow(0 20px 30px rgba(0,0,0,0.7))";
            } else if (isRight1) {
              // Right 1: partially visible behind the center active flyer
              transform = "translateX(clamp(70px, 20vw, 150px)) scale(0.9) translateY(4px)";
              opacity = 0.82;
              zIndex = 20;
              pointerEvents = "auto";
              cursor = "pointer";
              filter = "brightness(0.88) drop-shadow(0 12px 20px rgba(0,0,0,0.5))";
            } else if (isLeft1) {
              // Left 1: partially visible behind the center active flyer
              transform = "translateX(calc(-1 * clamp(70px, 20vw, 150px))) scale(0.9) translateY(4px)";
              opacity = 0.82;
              zIndex = 20;
              pointerEvents = "auto";
              cursor = "pointer";
              filter = "brightness(0.88) drop-shadow(0 12px 20px rgba(0,0,0,0.5))";
            } else if (isRight2) {
              transform = "translateX(clamp(130px, 36vw, 260px)) scale(0.8) translateY(10px)";
              opacity = 0.45;
              zIndex = 10;
              pointerEvents = "auto";
              cursor = "pointer";
              filter = "brightness(0.75)";
            } else if (isLeft2) {
              transform = "translateX(calc(-1 * clamp(130px, 36vw, 260px))) scale(0.8) translateY(10px)";
              opacity = 0.45;
              zIndex = 10;
              pointerEvents = "auto";
              cursor = "pointer";
              filter = "brightness(0.75)";
            }

            return (
              <div
                key={flyer.id || index}
                onClick={() => {
                  if (!isCenter) {
                    goToFlyer(index);
                  } else if (flyer.externalLink) {
                    window.open(flyer.externalLink, "_blank", "noopener,noreferrer");
                  } else if (flyer.link) {
                    window.location.href = flyer.link;
                  }
                }}
                className="absolute inset-0 m-auto flex items-center justify-center transition-all origin-center pointer-events-none"
                style={{
                  width: "fit-content",
                  maxWidth: "92vw",
                  height: "100%",
                  transform,
                  opacity,
                  zIndex,
                  filter,
                  transitionProperty: "transform, opacity, filter, z-index",
                  transitionDuration: `${TRANSITION_DURATION_MS}ms`,
                  transitionTimingFunction: "cubic-bezier(0.25, 1, 0.5, 1)",
                  willChange: "transform, opacity",
                }}
                aria-hidden={!isCenter}
              >
                {/* Physical Card Container - snug around the flyer image */}
                <div
                  className={`relative h-full max-h-[72vh] rounded-xl sm:rounded-2xl overflow-hidden border ${
                    isCenter 
                      ? "border-amber-400/50 shadow-2xl ring-1 ring-white/20" 
                      : "border-white/15 shadow-xl"
                  } flex items-center justify-center bg-transparent`}
                  style={{
                    pointerEvents,
                    cursor,
                    boxShadow: isCenter
                      ? "0 20px 50px -10px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 215, 0, 0.3)"
                      : "0 10px 25px -8px rgba(0, 0, 0, 0.6)",
                  }}
                >
                  {/* Category Tag on Active Flyer */}
                  {flyer.tag && (
                    <div
                      className={`absolute top-2.5 left-2.5 z-20 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase backdrop-blur-md transition-opacity duration-300 ${
                        isCenter
                          ? "bg-amber-500 text-slate-950 shadow-md opacity-100"
                          : "opacity-0"
                      }`}
                    >
                      {flyer.tag}
                    </div>
                  )}

                  {/* External Link Pill on Active Flyer */}
                  {isCenter && flyer.externalLink && (
                    <div className="absolute bottom-2.5 right-2.5 z-20 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold tracking-wide bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg flex items-center gap-1.5 transition-transform duration-200 hover:scale-105 pointer-events-auto">
                      <span>Visit Site</span>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                    </div>
                  )}

                  {/* Flyer Image with Aspect-Ratio Contain */}
                  <img
                    src={flyer.image}
                    alt={flyer.alt || flyer.title}
                    className="h-full w-auto max-h-[72vh] max-w-[88vw] sm:max-w-[440px] md:max-w-[460px] object-contain block select-none rounded-xl"
                    draggable={false}
                    loading={index === 0 || index === 1 ? "eager" : "lazy"}
                    onError={(e) => {
                      if (flyer.fallbackImage && e.currentTarget.src !== flyer.fallbackImage) {
                        e.currentTarget.src = flyer.fallbackImage;
                      }
                    }}
                  />
                </div>
              </div>
            );
          })}

          {/* Left Arrow Navigation Button */}
          <button
            type="button"
            onClick={prevFlyer}
            aria-label="Previous flyer"
            className="absolute left-1 sm:left-3 md:left-6 z-40 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/25 shadow-2xl backdrop-blur-md transition-all duration-200 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Right Arrow Navigation Button */}
          <button
            type="button"
            onClick={nextFlyer}
            aria-label="Next flyer"
            className="absolute right-1 sm:right-3 md:right-6 z-40 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/25 shadow-2xl backdrop-blur-md transition-all duration-200 transform hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* Bottom Pagination Indicators & Title */}
        <div className="mt-1 sm:mt-2 flex flex-col items-center gap-1.5">
          {/* Dot Indicators */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 shadow-lg">
            {flyers.map((flyer, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={flyer.id || idx}
                  type="button"
                  onClick={() => goToFlyer(idx)}
                  aria-label={`Go to flyer ${idx + 1}: ${flyer.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none ${
                    isActive
                      ? "w-6 bg-amber-400 shadow-sm shadow-amber-400/50"
                      : "w-1.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              );
            })}
          </div>

          {/* Title Text & Link */}
          <div className="text-center px-4 flex flex-col items-center gap-1">
            <p className="text-xs sm:text-[13px] font-medium text-white/90 drop-shadow line-clamp-1 max-w-sm sm:max-w-md">
              {flyers[currentIndex]?.title}
            </p>
            {flyers[currentIndex]?.externalLink && (
              <a
                href={flyers[currentIndex].externalLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-[11px] text-amber-300 hover:text-amber-200 underline font-semibold transition-colors"
              >
                <span>{flyers[currentIndex]?.linkText || "Visit Website"}</span>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AwardFlyerPopup;
