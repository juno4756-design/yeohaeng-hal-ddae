"use client";

import { useEffect, useState } from "react";
import PlaceCard from "../../components/PlaceCard";
import { getBookmarks, toggleBookmark } from "../../lib/bookmarks";
import { ATTRACTIONS, CAFES, RESTAURANTS, type Place } from "../../lib/travel";

const ALL_PLACES: Place[] = [...ATTRACTIONS, ...RESTAURANTS, ...CAFES];

export default function FavoritesPage() {
  const [likedIds, setLikedIds] = useState<string[]>([]);

  useEffect(() => {
    setLikedIds(getBookmarks());
  }, []);

  const likedPlaces = ALL_PLACES.filter((p) => likedIds.includes(p.id));

  return (
    <>
      <div className="page-header">
        <h1>❤️ 즐겨찾기</h1>
        <p>마음에 담아둔 장소를 모아봤어요.</p>
      </div>

      {likedPlaces.length === 0 ? (
        <p className="empty-state">아직 즐겨찾기한 장소가 없어요. 여행 추천 화면에서 하트를 눌러보세요.</p>
      ) : (
        <div className="grid">
          {likedPlaces.map((place) => (
            <PlaceCard key={place.id} place={place} liked onToggleLike={() => setLikedIds(toggleBookmark(place.id))} />
          ))}
        </div>
      )}
    </>
  );
}
