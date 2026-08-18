"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import PlaceCard from "../../components/PlaceCard";
import { getBookmarks, toggleBookmark } from "../../lib/bookmarks";
import { saveItinerary } from "../../lib/itineraries";
import {
  ATTRACTIONS,
  PURPOSES,
  RESTAURANTS,
  STYLES,
  buildRoute,
  formatMinutes,
  rankByPreference,
  type Purpose,
  type Style,
} from "../../lib/travel";

type WizardStep = "condition" | "recommend" | "route";

const STEP_ORDER: WizardStep[] = ["condition", "recommend", "route"];

export default function PlanPage() {
  const router = useRouter();

  const [step, setStep] = useState<WizardStep>("condition");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [useCurrentLocation, setUseCurrentLocation] = useState(true);
  const [purpose, setPurpose] = useState<Purpose | null>(null);
  const [style, setStyle] = useState<Style | null>(null);

  const [selectedAttractions, setSelectedAttractions] = useState<string[]>([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState<string | null>(null);
  const [cafeVariant, setCafeVariant] = useState(0);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLikedIds(getBookmarks());
  }, []);

  const rankedAttractions = useMemo(
    () => (purpose && style ? rankByPreference(ATTRACTIONS, purpose, style) : ATTRACTIONS),
    [purpose, style]
  );
  const rankedRestaurants = useMemo(
    () => (purpose && style ? rankByPreference(RESTAURANTS, purpose, style) : RESTAURANTS),
    [purpose, style]
  );

  const canGetRecommendations = Boolean(date && time && purpose && style);
  const canBuildRoute = selectedAttractions.length > 0;

  const route = useMemo(
    () => buildRoute(selectedAttractions, selectedRestaurant, cafeVariant),
    [selectedAttractions, selectedRestaurant, cafeVariant]
  );

  function handleGetRecommendations() {
    if (!canGetRecommendations) return;
    setSelectedAttractions(rankedAttractions.slice(0, 4).map((p) => p.id));
    setSelectedRestaurant(rankedRestaurants[0]?.id ?? null);
    setStep("recommend");
  }

  function toggleAttraction(id: string) {
    setSelectedAttractions((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]));
  }

  function toggleRestaurant(id: string) {
    setSelectedRestaurant((prev) => (prev === id ? null : id));
  }

  function handleLike(id: string) {
    setLikedIds(toggleBookmark(id));
  }

  function handleComplete() {
    if (!date || !time || !purpose || !style) return;
    saveItinerary({
      date,
      time,
      purpose,
      style,
      stopNames: route.stops.map((s) => s.name),
      walkMinutes: route.walkMinutes,
      busMinutes: route.busMinutes,
      totalMinutes: route.totalMinutes,
    });
    setSaved(true);
    router.push("/my");
  }

  const stepIndex = STEP_ORDER.indexOf(step);

  return (
    <>
      <div className="wizard-progress">
        {STEP_ORDER.map((s, i) => (
          <div key={s} className={`wizard-progress-bar${i <= stepIndex ? " wizard-progress-bar-active" : ""}`} />
        ))}
      </div>

      {step === "condition" && (
        <>
          <div className="page-header">
            <h1>여행 조건 설정</h1>
            <p>날짜, 시간, 목적과 스타일을 알려주시면 AI가 추천해드려요.</p>
          </div>

          <div className="field">
            <label>📅 여행 날짜</label>
            <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>

          <div className="field">
            <label>⏰ 출발 시간</label>
            <input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>

          <div className="field">
            <label>📍 출발 위치</label>
            <div className="btn-row">
              <button
                type="button"
                className={`choice-chip${useCurrentLocation ? " choice-chip-active" : ""}`}
                onClick={() => setUseCurrentLocation(true)}
              >
                현재 위치
              </button>
              <button
                type="button"
                className={`choice-chip${!useCurrentLocation ? " choice-chip-active" : ""}`}
                onClick={() => setUseCurrentLocation(false)}
              >
                전주역
              </button>
            </div>
          </div>

          <div className="field">
            <label>🎯 여행 목적</label>
            <div className="choice-group">
              {PURPOSES.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={`choice-chip${purpose === p ? " choice-chip-active" : ""}`}
                  onClick={() => setPurpose(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>❤️ 여행 스타일</label>
            <div className="choice-group">
              {STYLES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`choice-chip${style === s ? " choice-chip-active" : ""}`}
                  onClick={() => setStyle(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button type="button" className="btn btn-block" disabled={!canGetRecommendations} onClick={handleGetRecommendations}>
            AI 추천 받기
          </button>
        </>
      )}

      {step === "recommend" && (
        <>
          <div className="page-header">
            <h1>AI 추천 관광지</h1>
            <p>마음에 드는 곳을 선택하세요. AI 추천 배지가 붙은 곳을 우선 골라봤어요.</p>
          </div>

          <section>
            <h2 className="section-title">관광지</h2>
            <div className="grid">
              {rankedAttractions.map((place, i) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  selected={selectedAttractions.includes(place.id)}
                  onToggle={() => toggleAttraction(place.id)}
                  recommended={i < 2}
                  liked={likedIds.includes(place.id)}
                  onToggleLike={() => handleLike(place.id)}
                />
              ))}
            </div>
          </section>

          <section>
            <h2 className="section-title">추천 맛집</h2>
            <div className="grid">
              {rankedRestaurants.map((place, i) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  selected={selectedRestaurant === place.id}
                  onToggle={() => toggleRestaurant(place.id)}
                  recommended={i === 0}
                  liked={likedIds.includes(place.id)}
                  onToggleLike={() => handleLike(place.id)}
                />
              ))}
            </div>
          </section>

          <button type="button" className="btn btn-block" disabled={!canBuildRoute} onClick={() => setStep("route")}>
            다음
          </button>
        </>
      )}

      {step === "route" && (
        <>
          <div className="page-header">
            <h1>최적 동선</h1>
            <p>버스와 도보 이동 시간을 반영해서 짠 동선이에요.</p>
          </div>

          <div className="stat-row">
            <div className="stat-tile">
              <div className="value">{formatMinutes(route.totalMinutes)}</div>
              <div className="label">예상 소요시간</div>
            </div>
            <div className="stat-tile">
              <div className="value">{route.walkMinutes}분</div>
              <div className="label">도보</div>
            </div>
            <div className="stat-tile">
              <div className="value">{route.busMinutes}분</div>
              <div className="label">버스</div>
            </div>
          </div>

          <div className="route-timeline">
            {route.stops.map((stop, i) => (
              <div key={`${stop.id}-${i}`}>
                <div className="route-stop">
                  <div className="route-stop-marker">
                    <div className="route-stop-index">{i + 1}</div>
                    {i < route.stops.length - 1 && <div className="route-stop-line" />}
                  </div>
                  <div className="route-stop-body">
                    <div className="route-stop-name">
                      {stop.emoji} {stop.name}
                    </div>
                    <div className="route-stop-tagline">{stop.tagline}</div>
                  </div>
                </div>
                {i < route.hops.length && (
                  <p className="route-hop">
                    ↓ {route.hops[i].mode} {route.hops[i].minutes}분
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="btn-row">
            <button type="button" className="btn btn-outline" onClick={() => setCafeVariant((v) => v + 1)}>
              다시 추천
            </button>
            <button type="button" className="btn btn-outline" onClick={() => setStep("recommend")}>
              일정 수정
            </button>
          </div>
          <button type="button" className="btn btn-block" onClick={handleComplete} disabled={saved}>
            {saved ? "저장 완료!" : "완료"}
          </button>
        </>
      )}
    </>
  );
}
