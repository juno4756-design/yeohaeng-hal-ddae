"use client";

import type { Place } from "../lib/travel";

export default function PlaceCard({
  place,
  selected,
  onToggle,
  recommended,
  liked,
  onToggleLike,
}: {
  place: Place;
  selected?: boolean;
  onToggle?: () => void;
  recommended?: boolean;
  liked?: boolean;
  onToggleLike?: () => void;
}) {
  const content = (
    <>
      {onToggle && (
        <span className="place-card-check" aria-hidden="true">
          {selected ? "☑" : "☐"}
        </span>
      )}
      <span className="place-card-emoji">{place.emoji}</span>
      <span className="place-card-text">
        <span className="place-card-name">
          {place.name}
          {recommended && <span className="badge place-card-badge">AI 추천</span>}
        </span>
        <span className="place-card-tagline">{place.tagline}</span>
      </span>
    </>
  );

  return (
    <div className={`place-card${selected ? " place-card-selected" : ""}`}>
      {onToggle ? (
        <button type="button" className="place-card-main" onClick={onToggle} aria-pressed={selected}>
          {content}
        </button>
      ) : (
        <div className="place-card-main place-card-main-static">{content}</div>
      )}
      {onToggleLike && (
        <button
          type="button"
          className={`place-card-like${liked ? " place-card-like-active" : ""}`}
          aria-label="즐겨찾기"
          onClick={onToggleLike}
        >
          {liked ? "♥" : "♡"}
        </button>
      )}
    </div>
  );
}
