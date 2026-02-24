import { useCarousel } from "../../Hooks/usecarsol";
import "./Gallary.css";

export default function Gallery({ images, title }) {
  const { index, prev, next, goTo } = useCarousel(images.length);

  return (
    <div className="gallery">
      <div className="gallery-main">
        <img
          src={images[index]}
          alt={`${title} — ${index + 1} of ${images.length}`}
          className="gallery-main-img"
        />
        <button className="gallery-arrow gallery-arrow-left" onClick={prev}
          disabled={index === 0} aria-label="Previous image">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="15,18 9,12 15,6" />
          </svg>
        </button>
        <button className="gallery-arrow gallery-arrow-right" onClick={next}
          disabled={index === images.length - 1} aria-label="Next image">
          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <polyline points="9,18 15,12 9,6" />
          </svg>
        </button>
        <div className="gallery-counter">{index + 1} / {images.length}</div>
      </div>

      <div className="gallery-thumbs">
        {images.map((img, i) => (
          <button key={i} className={`gallery-thumb ${i === index ? "active" : ""}`}
            onClick={() => goTo(i)} aria-label={`View image ${i + 1}`}>
            <img src={img} alt={`${title} thumbnail ${i + 1}`} />
          </button>
        ))}
      </div>
    </div>
  );
}