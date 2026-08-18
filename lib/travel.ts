export type Purpose = "맛집" | "관광" | "카페" | "야경" | "가족" | "데이트";
export type Style = "사진" | "힐링" | "활동적";
export type PlaceKind = "관광지" | "맛집" | "카페";

export type Place = {
  id: string;
  name: string;
  kind: PlaceKind;
  emoji: string;
  tagline: string;
  purposes: Purpose[];
  styles: Style[];
  x: number;
  y: number;
  stayMinutes: number;
};

export const SITE_NAME = "AI 전주 뚜벅이 여행";
export const HEAD_COPY = "버스와 도보만으로 가장 효율적인 여행";

export const PURPOSES: Purpose[] = ["맛집", "관광", "카페", "야경", "가족", "데이트"];
export const STYLES: Style[] = ["사진", "힐링", "활동적"];

export const STATION: Place = {
  id: "station",
  name: "전주역",
  kind: "관광지",
  emoji: "🚉",
  tagline: "여행의 출발점이자 도착점",
  purposes: [],
  styles: [],
  x: 0,
  y: 0,
  stayMinutes: 0,
};

export const ATTRACTIONS: Place[] = [
  {
    id: "gyeonggijeon",
    name: "경기전",
    kind: "관광지",
    emoji: "⛩️",
    tagline: "조선 태조의 초상을 모신 왕실 사당",
    purposes: ["관광", "가족"],
    styles: ["사진", "힐링"],
    x: 2450,
    y: 850,
    stayMinutes: 30,
  },
  {
    id: "jeondong",
    name: "전동성당",
    kind: "관광지",
    emoji: "⛪",
    tagline: "붉은 벽돌이 인상적인 로마네스크 성당",
    purposes: ["관광", "데이트"],
    styles: ["사진", "힐링"],
    x: 2500,
    y: 800,
    stayMinutes: 30,
  },
  {
    id: "hanok",
    name: "한옥마을",
    kind: "관광지",
    emoji: "🏯",
    tagline: "700여 채 한옥이 모인 도심 속 전통마을",
    purposes: ["관광", "가족", "데이트"],
    styles: ["사진", "활동적"],
    x: 2600,
    y: 900,
    stayMinutes: 40,
  },
  {
    id: "jaman",
    name: "자만벽화마을",
    kind: "관광지",
    emoji: "🎨",
    tagline: "골목 벽마다 그림이 채워진 아기자기한 마을",
    purposes: ["관광", "데이트"],
    styles: ["사진", "힐링"],
    x: 2900,
    y: 750,
    stayMinutes: 30,
  },
  {
    id: "namubusijang",
    name: "남부시장",
    kind: "관광지",
    emoji: "🏮",
    tagline: "낮에는 전통시장, 밤에는 청년몰 야시장",
    purposes: ["맛집", "야경", "가족"],
    styles: ["활동적", "사진"],
    x: 2200,
    y: 1050,
    stayMinutes: 30,
  },
  {
    id: "omokdae",
    name: "오목대",
    kind: "관광지",
    emoji: "🌇",
    tagline: "한옥마을 전경이 한눈에 담기는 노을 명소",
    purposes: ["관광", "야경", "데이트"],
    styles: ["사진", "힐링"],
    x: 2800,
    y: 700,
    stayMinutes: 30,
  },
];

export const RESTAURANTS: Place[] = [
  {
    id: "veteran",
    name: "베테랑칼국수",
    kind: "맛집",
    emoji: "🍜",
    tagline: "전주 사람들이 줄 서서 먹는 칼국수 노포",
    purposes: ["맛집", "가족"],
    styles: ["힐링"],
    x: 2350,
    y: 950,
    stayMinutes: 50,
  },
  {
    id: "hyundaiok",
    name: "현대옥",
    kind: "맛집",
    emoji: "🍲",
    tagline: "전주식 콩나물국밥으로 유명한 로컬 맛집",
    purposes: ["맛집"],
    styles: ["활동적", "힐링"],
    x: 2150,
    y: 1000,
    stayMinutes: 50,
  },
  {
    id: "hanguk",
    name: "한국집",
    kind: "맛집",
    emoji: "🍱",
    tagline: "한옥마을 안쪽 정갈한 한정식 맛집",
    purposes: ["맛집", "가족", "데이트"],
    styles: ["힐링"],
    x: 2600,
    y: 950,
    stayMinutes: 50,
  },
];

export const CAFES: Place[] = [
  {
    id: "objet",
    name: "오브제이드 전망 카페",
    kind: "카페",
    emoji: "☕",
    tagline: "한옥마을 지붕 너머 노을을 담는 루프탑 카페",
    purposes: ["카페", "야경", "데이트"],
    styles: ["사진", "힐링"],
    x: 2650,
    y: 880,
    stayMinutes: 30,
  },
  {
    id: "gaekridan",
    name: "객리단길 카페거리",
    kind: "카페",
    emoji: "🍰",
    tagline: "전주역 인근 감성 가득한 소품샵·카페 골목",
    purposes: ["카페", "데이트"],
    styles: ["사진", "힐링"],
    x: 1300,
    y: 300,
    stayMinutes: 30,
  },
];

const ALL_PLACES: Place[] = [STATION, ...ATTRACTIONS, ...RESTAURANTS, ...CAFES];

export function getPlace(id: string): Place | undefined {
  return ALL_PLACES.find((p) => p.id === id);
}

export function scorePlace(place: Place, purpose: Purpose, style: Style): number {
  let score = 0;
  if (place.purposes.includes(purpose)) score += 2;
  if (place.styles.includes(style)) score += 1;
  return score;
}

export function rankByPreference<T extends Place>(places: T[], purpose: Purpose, style: Style): T[] {
  return [...places].sort((a, b) => scorePlace(b, purpose, style) - scorePlace(a, purpose, style));
}

function distance(a: Place, b: Place): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export type Hop = {
  from: Place;
  to: Place;
  mode: "도보" | "버스";
  minutes: number;
};

function hopBetween(a: Place, b: Place): Hop {
  const d = distance(a, b);
  if (d <= 900) {
    return { from: a, to: b, mode: "도보", minutes: Math.max(Math.round(d / 67), 1) };
  }
  return { from: a, to: b, mode: "버스", minutes: Math.max(Math.round(d / 230) + 6, 8) };
}

export type RouteResult = {
  stops: Place[];
  hops: Hop[];
  walkMinutes: number;
  busMinutes: number;
  stayMinutes: number;
  totalMinutes: number;
};

export function buildRoute(
  attractionIds: string[],
  restaurantId: string | null,
  cafeVariant = 0
): RouteResult {
  const remaining = attractionIds.map(getPlace).filter((p): p is Place => Boolean(p));
  const stops: Place[] = [STATION];
  let current: Place = STATION;

  while (remaining.length) {
    remaining.sort((a, b) => distance(current, a) - distance(current, b));
    const next = remaining.shift()!;
    stops.push(next);
    current = next;
  }

  if (restaurantId) {
    const restaurant = getPlace(restaurantId);
    if (restaurant) {
      stops.push(restaurant);
      current = restaurant;
    }
  }

  const cafeOrder = [...CAFES].sort((a, b) => distance(current, a) - distance(current, b));
  const cafe = cafeOrder[cafeVariant % cafeOrder.length];
  stops.push(cafe);
  current = cafe;

  stops.push(STATION);

  const hops: Hop[] = [];
  for (let i = 0; i < stops.length - 1; i++) {
    hops.push(hopBetween(stops[i], stops[i + 1]));
  }

  const walkMinutes = hops.filter((h) => h.mode === "도보").reduce((sum, h) => sum + h.minutes, 0);
  const busMinutes = hops.filter((h) => h.mode === "버스").reduce((sum, h) => sum + h.minutes, 0);
  const stayMinutes = stops.reduce((sum, s) => sum + s.stayMinutes, 0);

  return {
    stops,
    hops,
    walkMinutes,
    busMinutes,
    stayMinutes,
    totalMinutes: walkMinutes + busMinutes + stayMinutes,
  };
}

export function formatMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m}분`;
  if (m === 0) return `${h}시간`;
  return `${h}시간 ${m}분`;
}
