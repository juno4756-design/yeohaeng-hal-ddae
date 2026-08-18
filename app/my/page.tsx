"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getItineraries, removeItinerary, type SavedItinerary } from "../../lib/itineraries";
import { formatMinutes } from "../../lib/travel";

export default function MyPage() {
  const [itineraries, setItineraries] = useState<SavedItinerary[] | null>(null);

  useEffect(() => {
    setItineraries(getItineraries());
  }, []);

  return (
    <>
      <div className="page-header">
        <h1>👤 내 일정</h1>
        <p>완성한 여행 일정을 모아봤어요. 이 브라우저에만 저장돼요.</p>
      </div>

      {itineraries !== null && itineraries.length === 0 && (
        <div className="card">
          <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
            아직 완성된 일정이 없어요. 여행 조건을 입력하고 AI 추천 동선을 완성해보세요.
          </p>
          <Link href="/plan" className="btn btn-outline" style={{ display: "inline-block", marginTop: "10px" }}>
            여행 시작하기
          </Link>
        </div>
      )}

      {itineraries?.map((it) => (
        <div key={it.id} className="itinerary-card">
          <div className="itinerary-card-head">
            <strong>
              {it.date} · {it.time}
            </strong>
            <span className="badge">
              {it.purpose} · {it.style}
            </span>
          </div>
          <p className="itinerary-card-route">{it.stopNames.join(" → ")}</p>
          <div className="stat-row">
            <div className="stat-tile">
              <div className="value">{formatMinutes(it.totalMinutes)}</div>
              <div className="label">총 소요시간</div>
            </div>
            <div className="stat-tile">
              <div className="value">{it.walkMinutes}분</div>
              <div className="label">도보</div>
            </div>
            <div className="stat-tile">
              <div className="value">{it.busMinutes}분</div>
              <div className="label">버스</div>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setItineraries(removeItinerary(it.id))}
          >
            일정 삭제
          </button>
        </div>
      ))}
    </>
  );
}
