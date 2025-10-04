import React, { useState, useEffect } from "react";
import "./GreetingCarousel.css";

export default function GreetingCarousel({ greetings, fallbackImg, onImgError }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!greetings?.length) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % greetings.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [greetings?.length]);

  if (!greetings?.length) return null;

  return (
    <div className="greetings-section">
      <div className="carousel">
        <div
          className="carousel-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {greetings.map((g) => (
            <div key={g.id} className="carousel-item">
              <img
                src={g.img || fallbackImg}
                alt={g.title || "poster"}
                onError={onImgError}
              />
              {g.title ? <p>{g.title}</p> : null}
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="carousel-dots">
          {greetings.map((_, index) => (
            <button
              key={index}
              className={`dot ${current === index ? "active" : ""}`}
              onClick={() => setCurrent(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
