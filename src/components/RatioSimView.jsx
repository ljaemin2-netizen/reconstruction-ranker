import { useState, useMemo } from "react"
import { calcRatio, fmt, fmtJo } from "@/lib/calc"
import { SliderPanel } from "@/components/SliderPanel"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ChevronLeft, ArrowRight, AlertTriangle } from "lucide-react"

export function RatioSimView({ district, pub, setPub, mem, setMem, cost, setCost, onBack, onContrib }) {
    const [discl, setDiscl] = useState(true)
    const s = district.sim
    const base = useMemo(() => calcRatio(s, s.defPub, s.defMem, s.defCost), [s])
    const cur = useMemo(() => calcRatio(s, pub, mem, cost), [s, pub, mem, cost])

    if (discl) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center p-4">
                <Card className="max-w-md w-full border-2 border-yellow-500/20 bg-card shadow-2xl">
                    <CardContent className="pt-6">
                        <div className="flex justify-center mb-4">
                            <AlertTriangle className="h-12 w-12 text-yellow-500" />
                        </div>
                        <h2 className="text-xl font-bold text-center mb-4 text-yellow-500">비례율 시뮬레이션 안내</h2>
                        <div className="text-sm text-muted-foreground space-y-3 leading-relaxed">
                            <p>본 시뮬레이션은 <b className="text-foreground">재건축 사업의 추정 비례율 및 분담금을 개략적으로 산출</b>하기 위한 참고용 도구입니다.</p>
                            <p>• 실제 분담금은 관리처분계획 인가 시 확정되며, 본 시뮬레이션 결과와 상이할 수 있습니다.</p>
                            <p>• 일반분양가, 조합원분양가, 공사비 등의 변수는 사업 진행 과정에서 변동될 수 있습니다.</p>
                            <p>• 본 자료는 <b className="text-destructive">투자 권유 목적이 아니며</b>, 어떠한 투자 판단의 근거로도 사용될 수 없습니다.</p>
                            <p>• 종전자산 추정가액은 감정평가 전 참고 자료입니다.</p>
                        </div>
                        <Button
                            onClick={() => setDiscl(false)}
                            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 font-bold text-lg h-12 shadow-lg shadow-blue-500/20"
                        >
                            확인하고 시뮬레이션 시작
                        </Button>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background pb-20">
            <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border p-4">
                <div className="max-w-3xl mx-auto flex items-center gap-3">
                    <Button variant="ghost" size="sm" onClick={onBack} className="text-muted-foreground hover:text-foreground pl-0">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        랭킹
                    </Button>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-lg font-bold truncate">{district.name}</h1>
                        <p className="text-xs text-muted-foreground truncate">비례율 시뮬레이션 · {district.source}</p>
                    </div>
                </div>
            </header>

            <main className="max-w-3xl mx-auto p-4 space-y-4">
                <Card className="bg-card border-border overflow-hidden">
                    <div className="p-6 text-center relative">
                        <div className="text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-widest">추정 비례율</div>

                        {/* Gauge visualization can be complex, keeping simple SVG for now or replacing with a library if needed. customizing the previous SVG */}
                        <div className="relative w-48 h-24 mx-auto mb-2">
                            <svg width="192" height="96" viewBox="0 0 200 110" className="overflow-visible">
                                <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none" stroke="hsl(var(--secondary))" strokeWidth="12" strokeLinecap="round" />
                                <path d="M 10 100 A 90 90 0 0 1 190 100" fill="none"
                                    stroke={cur.ratio >= 0.7 ? "#22c55e" : cur.ratio >= 0.5 ? "#f59e0b" : "#ef4444"}
                                    strokeWidth="12" strokeLinecap="round"
                                    strokeDasharray={`${Math.max(0, Math.min(cur.ratio, 1)) * 283} 283`}
                                    className="transition-all duration-500 ease-out" />
                            </svg>
                            <div className="absolute bottom-0 left-0 right-0 text-center translate-y-2">
                                <span className={`text-4xl font-black tracking-tighter ${cur.ratio >= 0.7 ? "text-green-500" : cur.ratio >= 0.5 ? "text-amber-500" : "text-red-500"}`}>
                                    {(cur.ratio * 100).toFixed(2)}%
                                </span>
                            </div>
                        </div>

                        {cur.ratio !== base.ratio && (
                            <div className={`text-sm font-bold ${cur.ratio >= base.ratio ? "text-green-500" : "text-red-500"}`}>
                                {cur.ratio >= base.ratio ? "▲" : "▼"} {Math.abs((cur.ratio - base.ratio) * 100).toFixed(2)}%p
                            </div>
                        )}

                        <Card className="mt-6 bg-secondary/30 border-secondary">
                            <CardContent className="p-3">
                                <div className="text-[10px] text-muted-foreground font-bold mb-3 text-center">비례율 = ( 종후자산 − 사업비 ) ÷ 종전자산</div>
                                <div className="flex justify-center items-center gap-2 flex-wrap text-sm">
                                    <SimValue label="종후자산" value={fmtJo(cur.postT)} color="text-blue-400" />
                                    <span className="text-muted-foreground">−</span>
                                    <SimValue label="사업비" value={fmtJo(cur.bizT)} color="text-red-400" />
                                    <span className="text-muted-foreground">÷</span>
                                    <SimValue label="종전자산" value={fmtJo(s.prevTotal)} color="text-muted-foreground" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </Card>

                <SliderPanel sim={s} pub={pub} setPub={setPub} mem={mem} setMem={setMem} cost={cost} setCost={setCost} />

                <Button
                    onClick={onContrib}
                    className="w-full h-14 text-lg font-bold bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 shadow-lg shadow-emerald-500/20"
                >
                    💰 분담금 시뮬레이션 <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <div className="bg-muted/30 rounded-lg p-4 text-[10px] text-muted-foreground space-y-1">
                    <p>• 종전자산({fmtJo(s.prevTotal)})은 고정 · 임대(평당 6백만), 상가({fmtJo(s.shopTotal)}) 고정</p>
                    <p>• 부대공사비 = 공사비 × 30%</p>
                </div>
            </main>
        </div>
    )
}

function SimValue({ label, value, color }) {
    return (
        <div className="text-center bg-background/50 rounded px-2 py-1 border border-border/50">
            <div className="text-[9px] text-muted-foreground">{label}</div>
            <div className={`font-bold ${color}`}>{value}</div>
        </div>
    )
}
