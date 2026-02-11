import { useState, useMemo } from "react"
import { calcRatio, fmt, fmtJo, fmtEok } from "@/lib/calc"
import { SliderPanel } from "@/components/SliderPanel"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export function ContribSimView({ district, pub, setPub, mem, setMem, cost, setCost, onBack }) {
    const s = district.sim
    const [selGroup, setSelGroup] = useState(null)
    const [selType, setSelType] = useState(null)

    const cur = useMemo(() => calcRatio(s, pub, mem, cost), [s, pub, mem, cost])
    const selectedPrev = selGroup !== null && selType !== null ? district.prevGroups[selGroup]?.types[selType] : null
    const rights = selectedPrev ? selectedPrev.prev * cur.ratio : 0

    return (
        <div className="min-h-screen bg-background pb-20">
            <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border p-4">
                <div className="max-w-3xl mx-auto flex items-center gap-3">
                    <Button variant="ghost" size="sm" onClick={onBack} className="text-muted-foreground hover:text-foreground pl-0">
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        비례율
                    </Button>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-lg font-bold truncate">{district.name}</h1>
                        <p className="text-xs text-muted-foreground truncate">
                            분담금 시뮬레이션 · 비례율 <span className={cur.ratio >= 0.7 ? "text-green-500" : "text-amber-500"}>{(cur.ratio * 100).toFixed(2)}%</span>
                        </p>
                    </div>
                </div>
            </header>

            <main className="max-w-3xl mx-auto p-4 space-y-4">
                {/* Selection Area */}
                <Card className="bg-card border-border">
                    <div className="p-5">
                        <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                            <span>🏚️</span> 종전자산 선택 (내가 가진 아파트)
                        </h3>

                        <div className="mb-4">
                            <label className="text-xs font-semibold text-muted-foreground mb-2 block">1. 단지 선택</label>
                            <div className="flex flex-wrap gap-2">
                                {district.prevGroups.map((g, i) => (
                                    <Button
                                        key={i}
                                        variant={selGroup === i ? "default" : "outline"}
                                        size="sm"
                                        onClick={() => { setSelGroup(i); setSelType(null); }}
                                        className={cn(
                                            "text-xs h-8",
                                            selGroup === i ? "bg-blue-600 hover:bg-blue-700" : "bg-transparent"
                                        )}
                                    >
                                        {g.group}
                                    </Button>
                                ))}
                            </div>
                        </div>

                        {selGroup !== null && (
                            <div className="animate-in fade-in slide-in-from-top-1 duration-200">
                                <label className="text-xs font-semibold text-muted-foreground mb-2 block">2. 평형 선택</label>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                    {district.prevGroups[selGroup].types.map((t, i) => (
                                        <div
                                            key={i}
                                            onClick={() => setSelType(i)}
                                            className={cn(
                                                "cursor-pointer rounded-lg border p-3 transition-all",
                                                selType === i
                                                    ? "border-green-500 bg-green-500/10 ring-1 ring-green-500"
                                                    : "border-border bg-card hover:bg-accent"
                                            )}
                                        >
                                            <div className="flex justify-between items-center mb-1">
                                                <span className={cn("font-bold text-sm", selType === i ? "text-green-500" : "text-foreground")}>
                                                    {t.label}
                                                </span>
                                                <span className="text-xs text-muted-foreground">전용 {t.excl}㎡</span>
                                            </div>
                                            <div className="flex justify-between text-xs text-muted-foreground">
                                                <span>{fmt(t.hh)}세대</span>
                                                <span>종전 {fmtEok(t.prev)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {selectedPrev && (
                            <div className="mt-4 bg-muted/30 rounded-lg p-4 border border-border/50">
                                <div className="flex justify-around items-center text-center">
                                    <div>
                                        <div className="text-[10px] text-muted-foreground">종전자산</div>
                                        <div className="text-lg font-bold text-amber-500">{fmtEok(selectedPrev.prev)}</div>
                                    </div>
                                    <div className="text-muted-foreground">×</div>
                                    <div>
                                        <div className="text-[10px] text-muted-foreground">비례율</div>
                                        <div className={cn("text-lg font-bold", cur.ratio >= 0.7 ? "text-green-500" : "text-amber-500")}>
                                            {(cur.ratio * 100).toFixed(2)}%
                                        </div>
                                    </div>
                                    <div className="text-muted-foreground">=</div>
                                    <div>
                                        <div className="text-[10px] text-muted-foreground">권리가액</div>
                                        <div className="text-xl font-black text-blue-500">{fmtEok(rights)}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>

                {selectedPrev && (
                    <Card className="bg-card border-border overflow-hidden animate-in fade-in duration-300">
                        <div className="p-5">
                            <h3 className="font-bold text-foreground mb-1 flex items-center gap-2">
                                <span>🏗️</span> 신축 타입별 분담금
                            </h3>
                            <p className="text-xs text-muted-foreground mb-4">
                                {district.prevGroups[selGroup].group} {selectedPrev.label} → 신축 아파트 선택 시
                            </p>

                            <div className="overflow-x-auto -mx-5 px-5">
                                <table className="w-full text-sm min-w-[600px]">
                                    <thead>
                                        <tr className="border-b border-border text-xs text-muted-foreground">
                                            <th className="text-left font-medium py-2 px-1">신축타입</th>
                                            <th className="text-left font-medium py-2 px-1">전용(㎡)</th>
                                            <th className="text-left font-medium py-2 px-1">공급(㎡)</th>
                                            <th className="text-right font-medium py-2 px-1">조합원분양가</th>
                                            <th className="text-right font-medium py-2 px-1">권리가액</th>
                                            <th className="text-right font-medium py-2 px-1">분담금</th>
                                            <th className="text-right font-medium py-2 px-1">구분</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border/50">
                                        {district.newTypes.map((nt, idx) => {
                                            const newCost = nt.baseCost * (mem / s.defMem)
                                            const contrib = newCost - rights
                                            const isRefund = contrib < 0
                                            return (
                                                <tr key={idx} className="hover:bg-muted/30 transition-colors">
                                                    <td className={cn("py-3 px-1 font-bold", nt.ph ? "text-purple-400" : "text-foreground")}>
                                                        {nt.label}{nt.ph ? " 🏠" : ""}
                                                    </td>
                                                    <td className="py-3 px-1 text-muted-foreground text-xs">{nt.excl}</td>
                                                    <td className="py-3 px-1 text-muted-foreground text-xs">{fmt(nt.supM2, 1)}</td>
                                                    <td className="py-3 px-1 text-right font-medium text-foreground/80">{fmtEok(newCost)}</td>
                                                    <td className="py-3 px-1 text-right text-blue-400/80 text-xs">{fmtEok(rights)}</td>
                                                    <td className={cn("py-3 px-1 text-right font-black", isRefund ? "text-green-500" : "text-red-500")}>
                                                        {isRefund ? "−" : "+"}{fmtEok(Math.abs(contrib))}
                                                    </td>
                                                    <td className={cn("py-3 px-1 text-right text-xs font-bold", isRefund ? "text-green-500" : "text-red-500")}>
                                                        {isRefund ? "환급" : "추가부담"}
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                </table>
                            </div>
                            <p className="mt-4 text-[10px] text-muted-foreground">
                                • 분담금 = 조합원분양가(신축) − 권리가액(종전×비례율) · 양수=추가부담, 음수=환급
                            </p>
                        </div>
                    </Card>
                )}

                <SliderPanel sim={s} pub={pub} setPub={setPub} mem={mem} setMem={setMem} cost={cost} setCost={setCost} />

                <div className="bg-muted/30 rounded-lg p-4 text-[10px] text-muted-foreground space-y-1">
                    <p>• 조합원분양가 슬라이더 변경 시 → 신축 타입 조분가 + 비례율 동시 변동</p>
                    <p>• 공사비/일반분양가 변경 시 → 비례율 변동 → 권리가액 변동 → 분담금 변동</p>
                    <p className="text-amber-500/80 mt-2">⚠️ 참고용 시뮬레이션입니다. 관리처분계획과 상이할 수 있습니다.</p>
                </div>
            </main>
        </div>
    )
}
