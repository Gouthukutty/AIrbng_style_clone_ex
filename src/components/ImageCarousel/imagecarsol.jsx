import { useState } from "react";
import { useCarousel } from "../../Hooks/usecarsol";
import "./imagecarsol.css";

export default function ImageCarousel({ images }) {
  const { index, prev, next } = useCarousel(images.length);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img src={images[index]} alt="" className="carousel-img" loading="lazy" />
      {hovered && index > 0 && (
        <button className="arrow arrow-left" onClick={prev} aria-label="Previous">‹</button>
      )}
      {hovered && index < images.length - 1 && (
        <button className="arrow arrow-right" onClick={next} aria-label="Next">›</button>
      )}
      <div className="dots">
        {images.map((_, i) => (
          <span key={i} className={`dot ${i === index ? "active" : ""}`} />
        ))}
      </div>
    </div>
  );
}