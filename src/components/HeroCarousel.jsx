import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "../data/mock";

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const goNext = useCallback(
    () => setCurrent((p) => (p + 1) % heroSlides.length),
    []
  );
  const goPrev = () =>
    setCurrent((p) => (p - 1 + heroSlides.length) % heroSlides.length);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(goNext, 6000);
    return () => clearInterval(id);
  }, [paused, goNext]);

  return (
    <section
      className="relative w-full h-[60vh] sm:h-[70vh] md:h-[78vh] overflow-hidden bg-[#1a1a1a]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
            loading={idx === 0 ? "eager" : "lazy"}
            decoding={idx === 0 ? "sync" : "async"}
            fetchPriority={idx === 0 ? "high" : "low"}
          />
          <div className="absolute inset-0 hero-overlay" />
          {(slide.cta || slide.title || slide.subtitle) && (
            <div className="absolute inset-0 flex items-end justify-center pb-8 md:pb-12">
              <div
                key={current}
                className="w-full max-w-lg md:max-w-xl mx-4 bg-[#2a1a1f]/60 backdrop-blur-sm px-4 py-2.5 md:px-6 md:py-3 fade-in-up text-center rounded-sm"
              >
                {slide.cta && (
                  <div className="text-surface/90 font-sans-ui text-[10px] md:text-xs tracking-[0.18em] mb-0.5 uppercase">
                    {slide.cta}
                  </div>
                )}
                {slide.title && (
                  <h1
                    className="text-surface text-lg sm:text-xl md:text-2xl font-semibold leading-snug"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {slide.link ? (
                      <Link to={slide.link} className="hover:underline text-surface">
                        {slide.title}
                      </Link>
                    ) : (
                      slide.title
                    )}
                  </h1>
                )}
                {slide.subtitle && (
                  <p className="text-surface/85 mt-0.5 text-xs md:text-sm italic text-center">
                    {slide.subtitle}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Arrows */}
      <button
        onClick={goPrev}
        className="absolute right-20 md:right-24 bottom-6 z-20 bg-surface/90 hover:bg-surface text-brand rounded-full p-2.5 shadow-md transition"
        aria-label="Previous slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={goNext}
        className="absolute right-6 bottom-6 z-20 bg-surface/90 hover:bg-surface text-brand rounded-full p-2.5 shadow-md transition"
        aria-label="Next slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute left-6 lg:left-10 bottom-6 z-20 flex gap-2">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === current ? "w-8 bg-surface" : "w-2 bg-surface/50"
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
