import { useState, useEffect, useRef } from "react";
import "./header.css";

const DESTINATIONS = [
  "Greece", "Maldives", "Norway", "New York", "Italy",
  "Bali", "Switzerland", "Mexico", "Barcelona", "Finland",
];

export default function Header({ searchQuery, onSearch }) {
  const [open, setOpen] = useState(false);
  const [inputVal, setInputVal] = useState(searchQuery || "");
  const overlayRef = useRef(null);
  const inputRef = useRef(null);

  // Open overlay from any segment click
  const openOverlay = () => {
    setOpen(true);
    setTimeout(() => inputRef.current?.focus(), 60);
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  // Lock scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleClose = () => setOpen(false);

  const handleSubmit = (val) => {
    const q = (val ?? inputVal).trim();
    onSearch(q);
    setInputVal(q);
    setOpen(false);
  };

  const handleClear = () => {
    setInputVal("");
    onSearch("");
    inputRef.current?.focus();
  };

  const pillLabel = searchQuery
    ? searchQuery
    : "Anywhere";

  return (
    <>
      <header className="header">
        <div className="header-inner">

          {/* Logo */}
          <div className="logo" onClick={() => { onSearch(""); setInputVal(""); }}>
            <svg width="30" height="32" viewBox="0 0 30 32" fill="#FF385C" aria-hidden="true">
              <path d="M29.5 20.8c0 4.5-4.5 8.2-10 8.2s-10-3.7-10-8.2c0-2.2.9-4.2 2.5-5.8L15 8l3 7c1.6 1.6 2.5 3.6 2.5 5.8z" />
              <path d="M15 0C10.5 0 7 3.5 7 8c0 2.5 1 4.7 2.7 6.3L15 20l5.3-5.7C22 12.7 23 10.5 23 8c0-4.5-3.5-8-8-8z" />
            </svg>
            <span>airbnb</span>
          </div>

          {/* Search pill */}
          <div className="search-pill" role="search">
            <button className="search-segment" onClick={openOverlay} aria-label="Search location">
              <span className={`search-label${searchQuery ? " active-filter" : ""}`}>{pillLabel}</span>
            </button>
            <div className="search-divider" aria-hidden="true" />
            <button className="search-segment" onClick={openOverlay} aria-label="Search dates">
              <span className="search-label muted">Any week</span>
            </button>
            <div className="search-divider" aria-hidden="true" />
            <button className="search-segment" onClick={openOverlay} aria-label="Add guests">
              <span className="search-label muted">Add guests</span>
            </button>
            <button className="search-btn" onClick={openOverlay} aria-label="Search">
              <svg width="14" height="14" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </div>

          {/* Nav */}
          <nav className="header-nav" aria-label="Main navigation">
            <button className="nav-btn">Airbnb your home</button>
            <button className="nav-globe" aria-label="Language">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>
            <button className="nav-user" aria-label="User menu">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
              <div className="nav-avatar" aria-hidden="true">
                <svg width="20" height="20" fill="#fff" viewBox="0 0 24 24">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </button>
          </nav>
        </div>

        {/* Mobile compact search */}
        <div className="mobile-search">
          <button className="mobile-search-bar" onClick={openOverlay}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span>{searchQuery || "Where to?"}</span>
          </button>
        </div>
      </header>

      {/* ── Search overlay ─────────────────────────── */}
      {open && (
        <div
          className="search-overlay"
          ref={overlayRef}
          onClick={(e) => e.target === overlayRef.current && handleClose()}
        >
          <div className="search-modal">
            <div className="search-modal-top">
              <button className="search-close-btn" onClick={handleClose} aria-label="Close search">✕</button>
              <span className="search-modal-title">Where to?</span>
            </div>

            {/* Text input */}
            <div className="search-input-wrap">
              <svg width="18" height="18" fill="none" stroke="#717171" strokeWidth="2.2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                className="search-input"
                type="text"
                placeholder="Search destinations..."
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
              />
              {inputVal && (
                <button className="search-clear-btn" onClick={handleClear} aria-label="Clear">✕</button>
              )}
            </div>

            {/* Popular destinations */}
            <div className="search-section-label">Popular destinations</div>
            <div className="search-chips">
              {DESTINATIONS.map((d) => (
                <button
                  key={d}
                  className={`search-chip${inputVal.toLowerCase() === d.toLowerCase() ? " active" : ""}`}
                  onClick={() => handleSubmit(d)}
                >
                  <span className="chip-icon">📍</span>
                  {d}
                </button>
              ))}
            </div>

            {/* Search action */}
            <button className="search-go-btn" onClick={() => handleSubmit()}>
              <svg width="16" height="16" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Search
            </button>
          </div>
        </div>
      )}
    </>
  );
}