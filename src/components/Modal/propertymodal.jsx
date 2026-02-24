import { useRef, useCallback } from "react";
import { useScrollLock } from "../../Hooks/usescroollock";
import { useKeyPress } from "../../Hooks/usekeypress";
import Gallery from "../Gallary/Gallary";
import PriceCard from "../Pricecard/pricecard";
import "./propertymodal.css";

export default function PropertyModal({ property, onClose }) {
  const overlayRef = useRef(null);

  useScrollLock(true);
  useKeyPress("Escape", onClose);

  const handleOverlayClick = useCallback((e) => {
    if (e.target === overlayRef.current) onClose();
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label={property.title}
    >
      <div className="modal">
        {/* Sticky topbar */}
        <div className="modal-topbar">
          <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
          <div className="modal-actions">
            <button>Share</button>
            <button>Save</button>
          </div>
        </div>

        {/* Image gallery */}
        <Gallery images={property.images} title={property.title} />

        {/* Two-column content */}
        <div className="modal-content">
          <div className="modal-left">
            <h1>{property.title}</h1>
            <p>{property.region} · {property.location}</p>

            {/* Host row */}
            <div className="host-row">
              <div className="host-avatar">{property.host[0]}</div>
              <div>
                <p>Hosted by {property.host} {property.superhost && "· Superhost"}</p>
                <p>{property.guests} guests · {property.bedrooms} bd · {property.bathrooms} ba</p>
              </div>
            </div>

            <hr />
            <p className="description">{property.description}</p>
            <hr />

            {/* Amenities */}
            <h2>What this place offers</h2>
            <ul className="amenities">
              {property.amenities.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>

          {/* Sticky price card */}
          <div className="modal-right">
            <PriceCard property={property} />
          </div>
        </div>
      </div>
    </div>
  );
}