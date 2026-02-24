import { useState } from "react";
import ImageCarousel from "../ImageCarousel/imagecarsol";
import "./propertycard.css";

function HeartIcon({ active }) {
  return (
    <svg viewBox="0 0 32 32" width="16" height="16"
      fill={active ? "#FF385C" : "none"}
      stroke={active ? "#FF385C" : "white"}
      strokeWidth="2.5">
      <path d="M16 28S3 20 3 11a7 7 0 0 1 13-3.5A7 7 0 0 1 29 11c0 9-13 17-13 17z" />
    </svg>
  );
}

export default function PropertyCard({ property, onClick }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="card" onClick={() => onClick(property)}>
      <div className="card-image-wrap">
        <ImageCarousel images={property.images} />
        {property.superhost && (
          <span className="superhost-badge">Superhost</span>
        )}
        <button
          className="heart-btn"
          onClick={(e) => { e.stopPropagation(); setLiked((l) => !l); }}
          aria-label="Save to wishlist"
        >
          <HeartIcon active={liked} />
        </button>
      </div>
      <div className="card-body">
        <div className="card-row">
          <span className="card-location">{property.location}</span>
          <span className="card-rating">★ {property.rating}</span>
        </div>
        <p className="card-type">{property.type}</p>
        <p className="card-price"><strong>${property.price}</strong> / night</p>
      </div>
    </div>
  );
}