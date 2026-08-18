import Link from "next/link";
import { HEAD_COPY } from "../lib/travel";

const HOW_IT_WORKS = [
  { title: "여행 조건 입력", desc: "날짜, 시간, 출발 위치와 목적·스타일을 알려주세요." },
  { title: "AI 관광지 추천", desc: "취향에 맞는 관광지와 맛집을 AI가 골라드려요." },
  { title: "장소 선택", desc: "추천 목록에서 가고 싶은 곳을 체크하세요." },
  { title: "AI 최적 동선 완성", desc: "버스·도보 이동을 반영한 최적 동선을 만들어드려요." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <p className="hero-eyebrow">🚶 AI 전주 뚜벅이 여행</p>
        <h1>{HEAD_COPY}</h1>
        <p className="hero-sub">버스와 도보 이동 시간까지 계산해서, 전주를 가장 알차게 걷는 하루를 만들어드려요.</p>
        <Link href="/plan" className="btn">
          여행 시작하기
        </Link>
      </section>

      <section className="card">
        <h2>📍 서비스 소개</h2>
        <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>
          AI 전주 뚜벅이 여행은 차 없이 버스와 도보만으로 전주를 여행하는 분들을 위한 서비스예요. 여행
          목적과 스타일을 입력하면 AI가 관광지·맛집을 추천하고, 이동 시간까지 고려한 최적 동선을
          자동으로 짜드려요.
        </p>
      </section>

      <section>
        <h2 className="section-title">📍 이용 방법</h2>
        <div className="step-list">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.title} className="step-list-item">
              <span className="step-list-index">{i + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
