import { useState, useMemo } from "react";

/* ════════════════════════════════════════════
   DATA
   ════════════════════════════════════════════ */
const DISTRICTS = [
  {
    id: 1, name: "압구정3구역", location: "강남구 압구정동",
    landValuePerPyeong: 565, postCompletionValue: 250, constructionCost: 10.6,
    totalPostValue: 57220022, totalConstructionCost: 5896076, totalLandValue: 49432688,
    totalHouseholds: 3934, landArea: 240446, far: 300, maxFloors: 65,
    dataDate: "2026.01.31", source: "25.12 고시 기준", priceNote: "조합원 시세 기준",
    sim: {
      memberArea: 217914.16, publicArea: 15491.44, rentalArea: 17011.81,
      rentalPrice: 6, shopTotal: 1322639, grossArea: 427872.02, overheadRate: 0.3,
      prevTotal: 24936338.4,
      defPub: 85, defMem: 83, defCost: 10.6,
      pubSrc: "25.12 분상제 고시", memSrc: "25.12 고시", costSrc: "25.12 고시",
    },
    prevGroups: [
      { group: "현대1,2차", types: [
        { label: "43평", excl: 131.48, hh: 216, prev: 5063 },
        { label: "53평", excl: 161.19, hh: 180, prev: 7088 },
        { label: "54평", excl: 172.94, hh: 264, prev: 6928 },
        { label: "65평", excl: 196.21, hh: 300, prev: 8328 },
      ]},
      { group: "현대10차", types: [
        { label: "36평", excl: 108.15, hh: 96, prev: 4337 },
        { label: "50평", excl: 151.93, hh: 48, prev: 6145 },
      ]},
      { group: "현대3차", types: [
        { label: "33평", excl: 82.50, hh: 432, prev: 4091 },
      ]},
      { group: "현대14차", types: [
        { label: "32평", excl: 84.98, hh: 388, prev: 4348 },
      ]},
      { group: "현대13차", types: [
        { label: "36A평", excl: 105.45, hh: 104, prev: 4660 },
        { label: "36B평", excl: 108.47, hh: 130, prev: 4660 },
      ]},
      { group: "현대5차", types: [
        { label: "35평", excl: 82.23, hh: 224, prev: 4259 },
      ]},
      { group: "현대6,7차", types: [
        { label: "48평", excl: 144.70, hh: 560, prev: 5798 },
        { label: "53평", excl: 157.36, hh: 420, prev: 6373 },
        { label: "65평", excl: 196.70, hh: 252, prev: 7979 },
        { label: "80평", excl: 245.20, hh: 56, prev: 9995 },
      ]},
      { group: "현대4차", types: [
        { label: "44평", excl: 117.91, hh: 170, prev: 5989 },
      ]},
      { group: "대림아크로빌", types: [
        { label: "81평", excl: 232.67, hh: 4, prev: 6467 },
        { label: "85평", excl: 243.96, hh: 52, prev: 7449 },
      ]},
      { group: "대림빌라트", types: [
        { label: "75평", excl: 193.33, hh: 17, prev: 5499 },
        { label: "93평", excl: 234.75, hh: 2, prev: 6602 },
      ]},
      { group: "현대빌라트", types: [
        { label: "83평", excl: 181.81, hh: 17, prev: 5490 },
        { label: "87평", excl: 217.03, hh: 2, prev: 6403 },
      ]},
    ],
    newTypes: [
      { label: "59", excl: 59.9, supM2: 81.1, baseCost: 2036 },
      { label: "84", excl: 84.79, supM2: 113.81, baseCost: 2857 },
      { label: "99", excl: 99.46, supM2: 133.5, baseCost: 3352 },
      { label: "118", excl: 118.5, supM2: 159.06, baseCost: 3994 },
      { label: "134", excl: 134.27, supM2: 180.22, baseCost: 4525 },
      { label: "152", excl: 152.18, supM2: 204.26, baseCost: 5128 },
      { label: "167", excl: 167.89, supM2: 225.35, baseCost: 5658 },
      { label: "187", excl: 187.07, supM2: 251.1, baseCost: 6304 },
      { label: "214", excl: 214.89, supM2: 288.44, baseCost: 7242 },
      { label: "248", excl: 248.74, supM2: 333.88, baseCost: 8383 },
      { label: "187P", excl: 187.45, supM2: 251.61, baseCost: 6317, ph: true },
      { label: "214P", excl: 214.89, supM2: 288.44, baseCost: 7242, ph: true },
      { label: "248P", excl: 248.74, supM2: 333.88, baseCost: 8383, ph: true },
    ],
    rankTypes: [
      { name: "현대1,2차", pyeong: "43평", hh: 216, land: 17.57, prev: 50.63, kb: 66.84 },
      { name: "현대1,2차", pyeong: "53평", hh: 180, land: 21.97, prev: 70.88, kb: 86.17 },
      { name: "현대1,2차", pyeong: "54평", hh: 264, land: 21.97, prev: 69.28, kb: 96.70 },
      { name: "현대1,2차", pyeong: "65평", hh: 300, land: 26.28, prev: 83.28, kb: 120.92 },
      { name: "현대10차", pyeong: "36평", hh: 96, land: 17.66, prev: 43.37, kb: 61.75 },
      { name: "현대10차", pyeong: "50평", hh: 48, land: 25.11, prev: 61.45, kb: 76.75 },
      { name: "현대3차", pyeong: "33평", hh: 432, land: 12.77, prev: 40.91, kb: 56.63 },
      { name: "현대14차", pyeong: "32평", hh: 388, land: 17.54, prev: 43.48, kb: 62.50 },
      { name: "현대13차", pyeong: "36A평", hh: 234, land: 21.85, prev: 46.60, kb: 65.50 },
      { name: "현대5차", pyeong: "35평", hh: 224, land: 17.64, prev: 42.59, kb: 62.00 },
      { name: "현대6,7차", pyeong: "48평", hh: 560, land: 22.39, prev: 57.98, kb: 76.09 },
      { name: "현대6,7차", pyeong: "53평", hh: 420, land: 24.20, prev: 63.73, kb: 85.50 },
      { name: "현대6,7차", pyeong: "65평", hh: 252, land: 30.42, prev: 79.79, kb: 98.84 },
      { name: "현대6,7차", pyeong: "80평", hh: 56, land: 37.75, prev: 99.95, kb: 126.42 },
      { name: "현대4차", pyeong: "44평", hh: 170, land: 36.50, prev: 59.89, kb: 77.50 },
    ],
  },
  {
    id: 2, name: "신반포2단지", location: "서초구 반포동",
    landValuePerPyeong: 441, postCompletionValue: 210, constructionCost: 10,
    totalPostValue: 12801633, totalConstructionCost: 1757297, totalLandValue: 10945605,
    totalHouseholds: 1572, landArea: 49840, far: 437, maxFloors: 49,
    dataDate: "2026.01.26", source: "24.07 고시 기준", priceNote: "조합원 시세 기준",
    sim: {
      memberArea: 58286.16, publicArea: 5667.77, rentalArea: 4577.82,
      rentalPrice: 6, shopTotal: 108990.1, grossArea: 135176.67, overheadRate: 0.3,
      prevTotal: 4571252,
      defPub: 75, defMem: 73.29, defCost: 7.9,
      pubSrc: "24.07 고시", memSrc: "24.07 고시", costSrc: "24.07 고시",
    },
    prevGroups: [
      { group: "아파트", types: [
        { label: "68.91㎡(25평)", excl: 68.91, hh: 336, prev: 2050 },
        { label: "79.42㎡(29평)", excl: 79.42, hh: 288, prev: 2350 },
        { label: "92.2㎡(33평)", excl: 92.20, hh: 192, prev: 2870 },
        { label: "93.71㎡(34평)", excl: 93.71, hh: 144, prev: 2870 },
        { label: "107.31㎡(39평)", excl: 107.31, hh: 360, prev: 3150 },
        { label: "135.97㎡(49평)", excl: 135.97, hh: 60, prev: 3850 },
        { label: "137.66㎡(50평)", excl: 137.66, hh: 96, prev: 3850 },
        { label: "150.58㎡(55평)", excl: 150.58, hh: 96, prev: 4250 },
      ]},
    ],
    newTypes: [
      { label: "65", excl: 59.0, supM2: 88.373, baseCost: 2005 },
      { label: "75", excl: 74.0, supM2: 101.77, baseCost: 2309 },
      { label: "84", excl: 84.0, supM2: 113.408, baseCost: 2573 },
      { label: "94", excl: 94.0, supM2: 126.758, baseCost: 2790 },
      { label: "105", excl: 105.0, supM2: 141.443, baseCost: 3113 },
      { label: "112", excl: 112.0, supM2: 150.788, baseCost: 3284 },
      { label: "126", excl: 126.0, supM2: 169.478, baseCost: 3653 },
      { label: "138", excl: 138.0, supM2: 185.498, baseCost: 3830 },
      { label: "150", excl: 150.0, supM2: 204.518, baseCost: 6960, ph: true },
    ],
    rankTypes: [
      { name: "아파트", pyeong: "68.91㎡", hh: 336, land: 11.21, prev: 20.50, kb: 39.50 },
      { name: "아파트", pyeong: "79.42㎡", hh: 288, land: 13.03, prev: 23.50, kb: 41.50 },
      { name: "아파트", pyeong: "92.2㎡", hh: 192, land: 15.08, prev: 28.70, kb: 48.75 },
      { name: "아파트", pyeong: "93.71㎡", hh: 144, land: 15.08, prev: 28.70, kb: 48.75 },
      { name: "아파트", pyeong: "107.31㎡", hh: 360, land: 17.49, prev: 31.50, kb: 57.75 },
      { name: "아파트", pyeong: "135.97㎡", hh: 60, land: 22.60, prev: 38.50, kb: 65.25 },
      { name: "아파트", pyeong: "137.66㎡", hh: 96, land: 22.60, prev: 38.50, kb: 65.25 },
      { name: "아파트", pyeong: "150.58㎡", hh: 96, land: 25.43, prev: 42.50, kb: 76.75 },
    ],
  },
];

/* ════════════════════════════════════════════
   UTILS
   ════════════════════════════════════════════ */
function fmt(n, d = 0) {
  if (n == null) return "-";
  return n.toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function fmtJo(m) {
  const e = m / 100;
  if (e >= 10000) return `${Math.floor(e / 10000)}조 ${fmt(Math.round(e % 10000))}억`;
  return `${fmt(Math.round(e))}억`;
}
function fmtEok(million) {
  const e = million / 100;
  if (Math.abs(e) >= 1) return `${fmt(e, 0)}억`;
  return `${fmt(million, 0)}백만`;
}

function calcRatio(s, pub, mem, cost) {
  const memT = s.memberArea * mem;
  const pubT = s.publicArea * pub;
  const renT = s.rentalArea * s.rentalPrice;
  const postT = memT + pubT + renT + s.shopTotal;
  const cst = s.grossArea * cost;
  const oh = cst * s.overheadRate;
  const bizT = cst + oh;
  return { postT, bizT, ratio: (postT - bizT) / s.prevTotal, memT, pubT, renT, cst, oh };
}

/* ════════════════════════════════════════════
   SHARED COMPONENTS
   ════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
@import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css');
*{box-sizing:border-box;margin:0;padding:0}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#0b1219}::-webkit-scrollbar-thumb{background:#2a3a4a;border-radius:3px}
input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:4px;outline:none;cursor:pointer}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;border:3px solid #0b1219;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.5)}
`;

function RankBadge({ rank }) {
  const s = rank === 1
    ? { bg: "linear-gradient(135deg,#C9A435,#F7E683,#C9A435)", color: "#2a1f00", shadow: "0 4px 16px rgba(201,164,53,0.5)" }
    : { bg: "linear-gradient(135deg,#8E9DAE,#C4D0DC,#8E9DAE)", color: "#1a2333", shadow: "0 4px 14px rgba(142,157,174,0.35)" };
  return (
    <div style={{ width: 48, height: 48, borderRadius: 12, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 900, color: s.color, boxShadow: s.shadow, fontFamily: "'Playfair Display',serif", flexShrink: 0 }}>{rank}</div>
  );
}

function Bar({ label, value, max, color, suffix }) {
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#6a7a8a", marginBottom: 2 }}>
        <span>{label}</span><span style={{ color: "#a0b8d0", fontWeight: 600 }}>{fmt(value, 1)} {suffix}</span>
      </div>
      <div style={{ height: 5, borderRadius: 3, background: "#152030" }}>
        <div style={{ height: "100%", width: `${Math.min((value / max) * 100, 100)}%`, borderRadius: 3, background: color, transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
}

function Slider({ label, value, onChange, min, max, step, unit, source, color }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#c0d4e4" }}>{label}</span>
        <div>
          <span style={{ fontSize: 24, fontWeight: 900, color, letterSpacing: -0.5 }}>{fmt(value, step < 1 ? 1 : 0)}</span>
          <span style={{ fontSize: 11, color: "#5a7a9a", marginLeft: 3 }}>{unit}</span>
        </div>
      </div>
      <div style={{ position: "relative" }}>
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(parseFloat(e.target.value))}
          style={{ background: `linear-gradient(to right, ${color} 0%, ${color} ${((value - min) / (max - min)) * 100}%, #152030 ${((value - min) / (max - min)) * 100}%, #152030 100%)` }}
        />
        <style>{`input[type=range]::-webkit-slider-thumb{background:${color}}`}</style>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "#3a5a7a", marginTop: 4 }}>
        <span>{fmt(min, step < 1 ? 1 : 0)}</span>
        <span style={{ color: "#5a8aba" }}>{source}</span>
        <span>{fmt(max, step < 1 ? 1 : 0)}</span>
      </div>
    </div>
  );
}

function SliderPanel({ sim, pub, setPub, mem, setMem, cost, setCost }) {
  const s = sim;
  const reset = () => { setPub(s.defPub); setMem(s.defMem); setCost(s.defCost); };
  return (
    <div style={{ background: "#0f1922", borderRadius: 16, border: "1px solid #182838", padding: 20, marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: "#c0d4e4" }}>📊 변수 조정</span>
        <button onClick={reset} style={{ background: "#152030", border: "1px solid #1a2a3a", borderRadius: 6, padding: "4px 10px", color: "#5a8aba", fontSize: 11, fontWeight: 600, cursor: "pointer" }}>초기화</button>
      </div>
      <Slider label="일반분양가" value={pub} onChange={setPub}
        min={Math.round(s.defPub * 0.5)} max={Math.round(s.defPub * 4)} step={1}
        unit="백만/평" color="#29b6f6" source={`기본 ${fmt(s.defPub)} (${s.pubSrc})`} />
      <Slider label="조합원분양가" value={mem} onChange={setMem}
        min={Math.round(s.defMem * 0.5)} max={Math.round(s.defMem * 4)} step={1}
        unit="백만/평" color="#66bb6a" source={`기본 ${fmt(s.defMem, 2)} (${s.memSrc})`} />
      <Slider label="공사비 (연면적)" value={cost} onChange={setCost}
        min={Math.round(s.defCost * 0.5 * 10) / 10} max={Math.round(s.defCost * 2 * 10) / 10} step={0.1}
        unit="백만/평" color="#ef5350" source={`기본 ${fmt(s.defCost, 1)} (${s.costSrc})`} />
    </div>
  );
}

function BackBtn({ onClick, label = "← 뒤로" }) {
  return (
    <button onClick={onClick} style={{ background: "#152030", border: "1px solid #1a2a3a", borderRadius: 8, padding: "6px 12px", color: "#5a8aba", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{label}</button>
  );
}

/* ════════════════════════════════════════════
   비례율 시뮬레이션
   ════════════════════════════════════════════ */
function RatioSim({ district, pub, setPub, mem, setMem, cost, setCost, onBack, onContrib }) {
  const [discl, setDiscl] = useState(true);
  const s = district.sim;
  const base = useMemo(() => calcRatio(s, s.defPub, s.defMem, s.defCost), [s]);
  const cur = useMemo(() => calcRatio(s, pub, mem, cost), [s, pub, mem, cost]);

  if (discl) return (
    <div style={{ minHeight: "100vh", background: "#0b1219", fontFamily: "'Pretendard Variable',-apple-system,sans-serif", color: "#e4e8ec" }}>
      <style>{CSS}</style>
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "40px 20px" }}>
        <div style={{ background: "#111e2c", borderRadius: 16, border: "1px solid #1e3a5a", padding: "32px 28px" }}>
          <div style={{ fontSize: 28, textAlign: "center", marginBottom: 16 }}>⚠️</div>
          <h2 style={{ fontSize: 18, fontWeight: 800, textAlign: "center", marginBottom: 16, color: "#ffa726" }}>비례율 시뮬레이션 안내</h2>
          <div style={{ fontSize: 13, color: "#8aa0b8", lineHeight: 1.9 }}>
            <p style={{ marginBottom: 12 }}>본 시뮬레이션은 <b style={{ color: "#c0d4e4" }}>재건축 사업의 추정 비례율 및 분담금을 개략적으로 산출</b>하기 위한 참고용 도구입니다.</p>
            <p style={{ marginBottom: 12 }}>• 실제 분담금은 관리처분계획 인가 시 확정되며, 본 시뮬레이션 결과와 상이할 수 있습니다.</p>
            <p style={{ marginBottom: 12 }}>• 일반분양가, 조합원분양가, 공사비 등의 변수는 사업 진행 과정에서 변동될 수 있습니다.</p>
            <p style={{ marginBottom: 12 }}>• 본 자료는 <b style={{ color: "#ef5350" }}>투자 권유 목적이 아니며</b>, 어떠한 투자 판단의 근거로도 사용될 수 없습니다.</p>
            <p>• 종전자산 추정가액은 감정평가 전 참고 자료입니다.</p>
          </div>
          <button onClick={() => setDiscl(false)} style={{ width: "100%", padding: 14, marginTop: 24, borderRadius: 10, border: "none", background: "linear-gradient(135deg,#1565c0,#42a5f5)", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(30,136,229,0.3)" }}>
            확인하고 시뮬레이션 시작
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0b1219", fontFamily: "'Pretendard Variable',-apple-system,sans-serif", color: "#e4e8ec" }}>
      <style>{CSS}</style>
      <header style={{ background: "linear-gradient(180deg,#101c28,#0b1219)", borderBottom: "1px solid #1a2a3a", padding: "16px 20px" }}>
        <div style={{ maxWidth: 880, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
          <BackBtn onClick={onBack} label="← 랭킹" />
          <div><h1 style={{ fontSize: 18, fontWeight: 800 }}>{district.name}</h1><p style={{ fontSize: 11, color: "#4a6a8a" }}>비례율 시뮬레이션 · {district.source}</p></div>
        </div>
      </header>
      <main style={{ maxWidth: 880, margin: "0 auto", padding: "16px 16px 40px" }}>
        {/* 비례율 게이지 */}
        <div style={{ background: "#0f1922", borderRadius: 16, border: "1px solid #182838", padding: 20, marginBottom: 16 }}>
          <div style={{ textAlign: "center", padding: "16px 0" }}>
            <div style={{ fontSize: 11, color: "#5a7a9a", marginBottom: 8, fontWeight: 600 }}>추정 비례율</div>
            <div style={{ position: "relative", width: 200, height: 110, margin: "0 auto" }}>
              <svg width="200" height="110" viewBox="0 0 200 110">
                <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="#152535" strokeWidth="12" strokeLinecap="round" />
                <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none"
                  stroke={cur.ratio >= 0.7 ? "#66bb6a" : cur.ratio >= 0.5 ? "#ffa726" : "#ef5350"}
                  strokeWidth="12" strokeLinecap="round"
                  strokeDasharray={`${Math.max(0, Math.min(cur.ratio, 1)) * 283} 283`}
                  style={{ transition: "all 0.5s ease" }} />
              </svg>
              <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, textAlign: "center" }}>
                <div style={{ fontSize: 36, fontWeight: 900, color: cur.ratio >= 0.7 ? "#66bb6a" : cur.ratio >= 0.5 ? "#ffa726" : "#ef5350", letterSpacing: -1 }}>
                  {(cur.ratio * 100).toFixed(2)}%
                </div>
              </div>
            </div>
            {cur.ratio !== base.ratio && (
              <div style={{ fontSize: 12, marginTop: 4, color: cur.ratio >= base.ratio ? "#66bb6a" : "#ef5350", fontWeight: 600 }}>
                {cur.ratio >= base.ratio ? "▲" : "▼"} {Math.abs((cur.ratio - base.ratio) * 100).toFixed(2)}%p
              </div>
            )}
          </div>
          {/* 산식 */}
          <div style={{ background: "#0a1520", borderRadius: 10, padding: 14, border: "1px solid #152535", marginTop: 8 }}>
            <div style={{ fontSize: 10, color: "#4a6a8a", marginBottom: 10, fontWeight: 700, textAlign: "center" }}>비례율 = ( 종후자산 − 사업비 ) ÷ 종전자산</div>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
              {[
                { l: "종후자산", v: fmtJo(cur.postT), c: "#42a5f5" },
                { op: "−" },
                { l: "사업비", v: fmtJo(cur.bizT), c: "#ef5350" },
                { op: "÷" },
                { l: "종전자산", v: fmtJo(s.prevTotal), c: "#8a9aaa" },
                { op: "=" },
                { l: "비례율", v: `${(cur.ratio * 100).toFixed(2)}%`, c: cur.ratio >= 0.7 ? "#66bb6a" : cur.ratio >= 0.5 ? "#ffa726" : "#ef5350", big: true },
              ].map((x, i) => x.op ? (
                <span key={i} style={{ fontSize: 18, color: "#5a7a9a" }}>{x.op}</span>
              ) : (
                <div key={i} style={{ textAlign: "center", background: "#111c28", borderRadius: 8, padding: "8px 12px", border: x.big ? "1px solid #1e88e5" : "none" }}>
                  <div style={{ fontSize: 9, color: "#4a6a8a" }}>{x.l}</div>
                  <div style={{ fontSize: x.big ? 18 : 14, fontWeight: x.big ? 900 : 700, color: x.c }}>{x.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 슬라이더 */}
        <SliderPanel sim={s} pub={pub} setPub={setPub} mem={mem} setMem={setMem} cost={cost} setCost={setCost} />

        {/* 분담금 시뮬레이션 이동 버튼 */}
        <button onClick={onContrib} style={{
          width: "100%", padding: 16, borderRadius: 12, border: "1px solid #66bb6a",
          background: "linear-gradient(135deg,#0d2a1a,#153025)", color: "#66bb6a",
          fontSize: 15, fontWeight: 700, cursor: "pointer", marginBottom: 16,
          boxShadow: "0 2px 12px rgba(102,187,106,0.15)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          💰 분담금 시뮬레이션 →
        </button>

        <div style={{ padding: 14, borderRadius: 10, background: "#0d1720", border: "1px solid #152535", fontSize: 10, color: "#3a5a7a", lineHeight: 1.8 }}>
          <div>• 종전자산({fmtJo(s.prevTotal)})은 고정 · 임대(평당 6백만), 상가({fmtJo(s.shopTotal)}) 고정</div>
          <div>• 부대공사비 = 공사비 × 30%</div>
        </div>
      </main>
    </div>
  );
}

/* ════════════════════════════════════════════
   분담금 시뮬레이션
   ════════════════════════════════════════════ */
function ContribSim({ district, pub, setPub, mem, setMem, cost, setCost, onBack }) {
  const s = district.sim;
  const [selGroup, setSelGroup] = useState(null);
  const [selType, setSelType] = useState(null);

  const cur = useMemo(() => calcRatio(s, pub, mem, cost), [s, pub, mem, cost]);
  const base = useMemo(() => calcRatio(s, s.defPub, s.defMem, s.defCost), [s]);

  const selectedPrev = selGroup !== null && selType !== null
    ? district.prevGroups[selGroup]?.types[selType] : null;

  const rights = selectedPrev ? selectedPrev.prev * cur.ratio : 0;
  const baseRights = selectedPrev ? selectedPrev.prev * base.ratio : 0;

  return (
    <div style={{ minHeight: "100vh", background: "#0b1219", fontFamily: "'Pretendard Variable',-apple-system,sans-serif", color: "#e4e8ec" }}>
      <style>{CSS}</style>
      <header style={{ background: "linear-gradient(180deg,#101c28,#0b1219)", borderBottom: "1px solid #1a2a3a", padding: "16px 20px" }}>
        <div style={{ maxWidth: 880, margin: "0 auto", display: "flex", alignItems: "center", gap: 12 }}>
          <BackBtn onClick={onBack} label="← 비례율" />
          <div><h1 style={{ fontSize: 18, fontWeight: 800 }}>{district.name}</h1><p style={{ fontSize: 11, color: "#4a6a8a" }}>분담금 시뮬레이션 · 비례율 {(cur.ratio * 100).toFixed(2)}%</p></div>
        </div>
      </header>
      <main style={{ maxWidth: 880, margin: "0 auto", padding: "16px 16px 40px" }}>

        {/* 종전 타입 선택 */}
        <div style={{ background: "#0f1922", borderRadius: 16, border: "1px solid #182838", padding: 20, marginBottom: 16 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#c0d4e4", marginBottom: 14 }}>🏚️ 종전자산 선택 (내가 가진 아파트)</div>

          {/* 단지 선택 */}
          <div style={{ fontSize: 11, color: "#5a7a9a", marginBottom: 6, fontWeight: 600 }}>1. 단지 선택</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 14 }}>
            {district.prevGroups.map((g, i) => (
              <button key={i} onClick={() => { setSelGroup(i); setSelType(null); }} style={{
                padding: "8px 14px", borderRadius: 8, border: `1px solid ${selGroup === i ? "#42a5f5" : "#1a2a3a"}`,
                background: selGroup === i ? "#152a45" : "#111c28", color: selGroup === i ? "#42a5f5" : "#8a9aaa",
                fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
              }}>{g.group}</button>
            ))}
          </div>

          {/* 평형 선택 */}
          {selGroup !== null && (
            <>
              <div style={{ fontSize: 11, color: "#5a7a9a", marginBottom: 6, fontWeight: 600 }}>2. 평형 선택</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 }}>
                {district.prevGroups[selGroup].types.map((t, i) => (
                  <button key={i} onClick={() => setSelType(i)} style={{
                    padding: "10px 14px", borderRadius: 8,
                    border: `1px solid ${selType === i ? "#66bb6a" : "#1a2a3a"}`,
                    background: selType === i ? "#1a3020" : "#111c28",
                    color: selType === i ? "#66bb6a" : "#b0c8e0",
                    fontSize: 13, fontWeight: 600, cursor: "pointer", textAlign: "left",
                    display: "flex", justifyContent: "space-between", transition: "all 0.2s",
                  }}>
                    <span>{t.label} <span style={{ fontSize: 11, color: "#5a7a9a" }}>(전용 {t.excl}㎡)</span></span>
                    <span style={{ fontSize: 11, color: "#5a7a9a" }}>{fmt(t.hh)}세대 · 종전 {fmtEok(t.prev)}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* 선택 결과 요약 */}
          {selectedPrev && (
            <div style={{ background: "#0a1520", borderRadius: 10, padding: 14, border: "1px solid #152535", marginTop: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-around", textAlign: "center", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 10, color: "#5a7a9a" }}>종전자산</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: "#ffa726" }}>{fmtEok(selectedPrev.prev)}</div>
                </div>
                <div style={{ fontSize: 18, color: "#5a7a9a", alignSelf: "center" }}>×</div>
                <div>
                  <div style={{ fontSize: 10, color: "#5a7a9a" }}>비례율</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: cur.ratio >= 0.7 ? "#66bb6a" : "#ffa726" }}>{(cur.ratio * 100).toFixed(2)}%</div>
                </div>
                <div style={{ fontSize: 18, color: "#5a7a9a", alignSelf: "center" }}>=</div>
                <div>
                  <div style={{ fontSize: 10, color: "#5a7a9a" }}>권리가액</div>
                  <div style={{ fontSize: 18, fontWeight: 900, color: "#42a5f5" }}>{fmtEok(rights)}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 분담금 테이블 */}
        {selectedPrev && (
          <div style={{ background: "#0f1922", borderRadius: 16, border: "1px solid #182838", padding: 20, marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#c0d4e4", marginBottom: 4 }}>🏗️ 신축 타입별 분담금</div>
            <div style={{ fontSize: 11, color: "#5a7a9a", marginBottom: 14 }}>
              {district.prevGroups[selGroup].group} {selectedPrev.label} → 신축 아파트 선택 시
            </div>
            <div style={{ overflowX: "auto", borderRadius: 10, border: "1px solid #182838" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12, minWidth: 580 }}>
                <thead>
                  <tr style={{ background: "#0d1720" }}>
                    {["신축타입", "전용(㎡)", "공급(㎡)", "조합원분양가", "권리가액", "분담금", ""].map((h, i) => (
                      <th key={i} style={{ padding: "9px 10px", textAlign: i > 2 ? "right" : "left", color: "#4a6a8a", fontWeight: 700, borderBottom: "1px solid #182838", whiteSpace: "nowrap" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {district.newTypes.map((nt, idx) => {
                    const newCost = nt.baseCost * (mem / s.defMem);
                    const contrib = newCost - rights;
                    const baseNewCost = nt.baseCost;
                    const baseContrib = baseNewCost - baseRights;
                    const isRefund = contrib < 0;
                    return (
                      <tr key={idx} style={{ background: idx % 2 ? "#0c1620" : "transparent", borderBottom: "1px solid #111c28" }}>
                        <td style={{ padding: "8px 10px", fontWeight: 700, color: nt.ph ? "#ce93d8" : "#c0d4e4" }}>
                          {nt.label}{nt.ph ? " 🏠" : ""}
                        </td>
                        <td style={{ padding: "8px 10px", color: "#7a8a9a" }}>{nt.excl}</td>
                        <td style={{ padding: "8px 10px", color: "#7a8a9a" }}>{fmt(nt.supM2, 1)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: "#a0c0e0", fontWeight: 600 }}>{fmtEok(newCost)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", color: "#42a5f5" }}>{fmtEok(rights)}</td>
                        <td style={{ padding: "8px 10px", textAlign: "right", fontWeight: 800, fontSize: 13, color: isRefund ? "#66bb6a" : "#ef5350" }}>
                          {isRefund ? "−" : "+"}{fmtEok(Math.abs(contrib))}
                        </td>
                        <td style={{ padding: "8px 10px", textAlign: "right", fontSize: 10, color: isRefund ? "#66bb6a" : "#ef5350", fontWeight: 600, whiteSpace: "nowrap" }}>
                          {isRefund ? "환급" : "추가부담"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div style={{ marginTop: 10, fontSize: 10, color: "#3a5a7a" }}>
              • 분담금 = 조합원분양가(신축) − 권리가액(종전×비례율) · 양수=추가부담, 음수=환급
            </div>
          </div>
        )}

        {/* 슬라이더 */}
        <SliderPanel sim={s} pub={pub} setPub={setPub} mem={mem} setMem={setMem} cost={cost} setCost={setCost} />

        <div style={{ padding: 14, borderRadius: 10, background: "#0d1720", border: "1px solid #152535", fontSize: 10, color: "#3a5a7a", lineHeight: 1.8 }}>
          <div>• 조합원분양가 슬라이더 변경 시 → 신축 타입 조분가 + 비례율 동시 변동</div>
          <div>• 공사비/일반분양가 변경 시 → 비례율 변동 → 권리가액 변동 → 분담금 변동</div>
          <div style={{ marginTop: 4, color: "#2a4a6a" }}>⚠️ 참고용 시뮬레이션입니다. 관리처분계획과 상이할 수 있습니다.</div>
        </div>
      </main>
    </div>
  );
}

/* ════════════════════════════════════════════
   MAIN APP
   ════════════════════════════════════════════ */
export default function App() {
  const [view, setView] = useState("ranking");
  const [distId, setDistId] = useState(null);
  const [openId, setOpenId] = useState(null);
  const [sortBy, setSortBy] = useState("landValue");

  // 슬라이더 state (district별)
  const [sliders, setSliders] = useState({});
  const dist = DISTRICTS.find(d => d.id === distId);

  function getSliders(d) {
    if (!d) return {};
    const k = d.id;
    return sliders[k] || { pub: d.sim.defPub, mem: d.sim.defMem, cost: d.sim.defCost };
  }
  function setSlider(key, val) {
    if (!dist) return;
    setSliders(prev => ({ ...prev, [dist.id]: { ...getSliders(dist), [key]: val } }));
  }
  const sl = dist ? getSliders(dist) : {};

  const sorted = useMemo(() => {
    return [...DISTRICTS].sort((a, b) => {
      if (sortBy === "landValue") return b.landValuePerPyeong - a.landValuePerPyeong;
      if (sortBy === "postValue") return b.postCompletionValue - a.postCompletionValue;
      return (a.constructionCost / a.postCompletionValue) - (b.constructionCost / b.postCompletionValue);
    });
  }, [sortBy]);

  const maxLV = Math.max(...DISTRICTS.map(d => d.landValuePerPyeong));
  const maxPV = Math.max(...DISTRICTS.map(d => d.postCompletionValue));

  /* 비례율 시뮬레이션 */
  if (view === "ratio" && dist) {
    return <RatioSim district={dist}
      pub={sl.pub} setPub={v => setSlider("pub", v)}
      mem={sl.mem} setMem={v => setSlider("mem", v)}
      cost={sl.cost} setCost={v => setSlider("cost", v)}
      onBack={() => setView("ranking")}
      onContrib={() => setView("contrib")}
    />;
  }

  /* 분담금 시뮬레이션 */
  if (view === "contrib" && dist) {
    return <ContribSim district={dist}
      pub={sl.pub} setPub={v => setSlider("pub", v)}
      mem={sl.mem} setMem={v => setSlider("mem", v)}
      cost={sl.cost} setCost={v => setSlider("cost", v)}
      onBack={() => setView("ratio")}
    />;
  }

  /* 랭킹 */
  return (
    <div style={{ minHeight: "100vh", background: "#0b1219", fontFamily: "'Pretendard Variable',-apple-system,sans-serif", color: "#e4e8ec" }}>
      <style>{CSS}</style>
      <header style={{ background: "linear-gradient(180deg,#101c28,#0b1219)", borderBottom: "1px solid #1a2a3a", padding: "20px 20px 16px" }}>
        <div style={{ maxWidth: 880, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg,#1565c0,#42a5f5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900, color: "#fff", boxShadow: "0 2px 10px rgba(30,136,229,0.4)" }}>R</div>
            <h1 style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, background: "linear-gradient(90deg,#e4e8ec,#80a8c8)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>재건축 랭커</h1>
          </div>
          <p style={{ fontSize: 12, color: "#4a6a8a", marginTop: 6 }}>재건축 완공 전제 · 조합원 지분 평당 토지가치 기준</p>
          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            {[{ k: "landValue", l: "지분가치순" }, { k: "postValue", l: "준공후가치순" }, { k: "costEff", l: "비용효율순" }].map(s => (
              <button key={s.k} onClick={() => setSortBy(s.k)} style={{
                padding: "5px 13px", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 11, fontWeight: 600,
                background: sortBy === s.k ? "linear-gradient(135deg,#1565c0,#42a5f5)" : "#152030",
                color: sortBy === s.k ? "#fff" : "#4a6a8a",
                boxShadow: sortBy === s.k ? "0 2px 8px rgba(30,136,229,0.3)" : "none",
              }}>{s.l}</button>
            ))}
          </div>
        </div>
      </header>

      <main style={{ maxWidth: 880, margin: "0 auto", padding: "16px 12px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {sorted.map((d, i) => {
            const rank = i + 1;
            const open = openId === d.id;
            return (
              <div key={d.id} style={{
                background: open ? "#111e2c" : "#0f1922", border: `1px solid ${open ? "#1e88e5" : "#182838"}`,
                borderRadius: 14, overflow: "hidden", transition: "all 0.3s",
                boxShadow: open ? "0 4px 20px rgba(30,136,229,0.12)" : "none",
              }}>
                <div onClick={() => setOpenId(open ? null : d.id)} style={{ padding: "16px 18px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14 }}>
                  <RankBadge rank={rank} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                      <span style={{ fontSize: 17, fontWeight: 800 }}>{d.name}</span>
                      <span style={{ fontSize: 11, color: "#4a6a8a" }}>{d.location}</span>
                    </div>
                    <div style={{ display: "flex", gap: 14, marginTop: 7, flexWrap: "wrap" }}>
                      <div>
                        <div style={{ fontSize: 9, color: "#4a6a8a" }}>지분 평당가치</div>
                        <div style={{ fontSize: 19, fontWeight: 900, color: "#42a5f5" }}>{fmt(d.landValuePerPyeong)}<span style={{ fontSize: 10, fontWeight: 500, color: "#3a7aaa" }}> 백만/평</span></div>
                      </div>
                      <div style={{ borderLeft: "1px solid #1a2a3a", paddingLeft: 14 }}>
                        <div style={{ fontSize: 9, color: "#4a6a8a" }}>준공후 시세</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "#a0c0e0" }}>{fmt(d.postCompletionValue)}<span style={{ fontSize: 10, color: "#4a6a8a" }}> 백만/평</span></div>
                      </div>
                      <div style={{ borderLeft: "1px solid #1a2a3a", paddingLeft: 14 }}>
                        <div style={{ fontSize: 9, color: "#4a6a8a" }}>공사비</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "#a0c0e0" }}>{fmt(d.constructionCost, 1)}<span style={{ fontSize: 10, color: "#4a6a8a" }}> 백만/평</span></div>
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: 14, color: "#4a6a8a", transition: "transform 0.3s", transform: open ? "rotate(180deg)" : "none" }}>▼</span>
                </div>
                <div style={{ padding: "0 18px 12px" }}>
                  <Bar label="준공후가치" value={d.postCompletionValue} max={maxPV} color="linear-gradient(90deg,#1565c0,#42a5f5)" suffix="백만/평" />
                  <Bar label="공사비" value={d.constructionCost} max={15} color="linear-gradient(90deg,#b71c1c,#ef5350)" suffix="백만/평" />
                  <Bar label="지분가치" value={d.landValuePerPyeong} max={maxLV + 40} color="linear-gradient(90deg,#1b5e20,#66bb6a)" suffix="백만/평" />
                </div>
                {open && (
                  <div style={{ borderTop: "1px solid #1a2a3a", padding: "14px 18px", background: "linear-gradient(180deg,#0d1a26,#0b1219)" }}>
                    <button onClick={() => { setDistId(d.id); setView("ratio"); }} style={{
                      width: "100%", padding: 14, borderRadius: 10, border: "1px solid #1e88e5",
                      background: "linear-gradient(135deg,#0d2040,#152a45)", color: "#42a5f5",
                      fontSize: 14, fontWeight: 700, cursor: "pointer", marginBottom: 14,
                      boxShadow: "0 2px 12px rgba(30,136,229,0.15)",
                    }}>📊 비례율 시뮬레이션 →</button>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 8, marginBottom: 14 }}>
                      {[["세대수", `${fmt(d.totalHouseholds)}세대`], ["대지면적", `${fmt(d.landArea)}㎡`], ["용적률", `${d.far}%`], ["최고층", `${d.maxFloors}층`],
                        ["준공후 총가치", fmtJo(d.totalPostValue)], ["총 건축비", fmtJo(d.totalConstructionCost)], ["토지 총가치", fmtJo(d.totalLandValue)], ["기준일", d.dataDate],
                      ].map(([l, v], idx) => (
                        <div key={idx} style={{ background: "#111c28", borderRadius: 9, padding: "9px 11px", border: "1px solid #182838" }}>
                          <div style={{ fontSize: 9, color: "#4a6a8a", marginBottom: 2 }}>{l}</div>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#c0d4e4" }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ fontSize: 10, color: "#4a6a8a", marginBottom: 6, fontWeight: 700 }}>조합원 타입별 현황</div>
                    <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid #182838" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11, minWidth: 500 }}>
                        <thead><tr style={{ background: "#0d1720" }}>
                          {["단지", "타입", "세대", "지분(평)", "종전(억)", "KB(만)"].map((h, i) => (
                            <th key={i} style={{ padding: "7px 9px", textAlign: i > 1 ? "right" : "left", color: "#4a6a8a", fontWeight: 700, borderBottom: "1px solid #182838" }}>{h}</th>
                          ))}
                        </tr></thead>
                        <tbody>
                          {d.rankTypes.map((t, idx) => (
                            <tr key={idx} style={{ background: idx % 2 ? "#0c1620" : "transparent" }}>
                              <td style={{ padding: "6px 9px", color: "#90b0d0", fontWeight: 600 }}>{t.name}</td>
                              <td style={{ padding: "6px 9px", color: "#7a8a9a" }}>{t.pyeong}</td>
                              <td style={{ padding: "6px 9px", textAlign: "right", color: "#b0c8e0" }}>{fmt(t.hh)}</td>
                              <td style={{ padding: "6px 9px", textAlign: "right", color: "#b0c8e0" }}>{fmt(t.land, 2)}</td>
                              <td style={{ padding: "6px 9px", textAlign: "right", color: "#b0c8e0" }}>{fmt(t.prev, 2)}</td>
                              <td style={{ padding: "6px 9px", textAlign: "right", color: "#42a5f5", fontWeight: 700 }}>{fmt(t.kb, 0)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div style={{ marginTop: 10, fontSize: 9, color: "#2a4a6a", textAlign: "right" }}>{d.source} · {d.priceNote} · {d.dataDate}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 20, padding: 14, borderRadius: 10, background: "#0d1720", border: "1px solid #152535", fontSize: 10, color: "#3a5a7a", lineHeight: 1.8 }}>
          <div style={{ fontWeight: 700, color: "#5a7a9a", marginBottom: 4 }}>📌 랭킹 산출 기준</div>
          <div>• <b style={{ color: "#4a8aba" }}>지분 평당가치</b> = 준공후가치 − 공사비 − 기타 → 조합원 대지지분 평당 환산</div>
          <div style={{ marginTop: 6, color: "#2a4a6a" }}>⚠️ 투자 권유가 아닙니다. MVP v0.3</div>
        </div>
      </main>
    </div>
  );
}