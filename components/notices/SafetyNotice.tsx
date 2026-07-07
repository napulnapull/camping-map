const SAFETY_TIPS = [
  "거래 위치는 상세 주소 대신 동 단위로만 공개돼요.",
  "전화번호 등 개인 연락처는 직접 주고받지 마세요.",
  "만남은 가급적 공공장소나 사람이 많은 곳에서 진행해주세요.",
  "무료 나눔 물품을 되파는 행위는 금지돼요.",
  "약속을 잡았다면 노쇼 없이 지켜주세요.",
];

export default function SafetyNotice() {
  return (
    <section className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
      <h2 className="font-semibold text-emerald-900">안전거래 안내</h2>
      <ul className="mt-3 space-y-1.5 text-sm text-emerald-800">
        {SAFETY_TIPS.map((tip) => (
          <li key={tip} className="flex gap-2">
            <span aria-hidden>✓</span>
            <span>{tip}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
