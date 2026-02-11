import { useState } from "react"
import { ChevronDown, Trophy } from "lucide-react" // Using Trophy instead of RankBadge component for now, or reimplement
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

function fmt(n, d = 0) {
    if (n == null) return "-"
    return n.toLocaleString("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d })
}

function fmtJo(m) {
    const e = m / 100
    if (e >= 10000) return `${Math.floor(e / 10000)}조 ${fmt(Math.round(e % 10000))}억`
    return `${fmt(Math.round(e))}억`
}

function RankBadge({ rank }) {
    const isTop = rank === 1
    return (
        <div
            className={cn(
                "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl font-black shadow-lg",
                isTop
                    ? "bg-gradient-to-br from-[#C9A435] via-[#F7E683] to-[#C9A435] text-[#2a1f00] shadow-[#C9A435]/50"
                    : "bg-gradient-to-br from-slate-400 via-slate-200 to-slate-400 text-slate-900 shadow-slate-400/35"
            )}
            style={{ fontFamily: "'Playfair Display', serif" }}
        >
            {rank}
        </div>
    )
}

function Bar({ label, value, max, colorClass, suffix }) {
    const percentage = Math.min((value / max) * 100, 100)
    return (
        <div className="mb-2">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>{label}</span>
                <span className="font-semibold text-foreground/80">
                    {fmt(value, 1)} {suffix}
                </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                <div
                    className={cn("h-full rounded-full transition-all duration-500", colorClass)}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    )
}

export function DistrictCard({ district, rank, maxLV, maxPV, open, onToggle, onSimulate }) {
    return (
        <Card
            className={cn(
                "bg-card transition-all duration-300 overflow-hidden border-border/50",
                open && "ring-1 ring-primary shadow-lg shadow-primary/5 bg-accent/20"
            )}
        >
            <div
                onClick={onToggle}
                className="flex cursor-pointer items-center gap-4 p-4 hover:bg-accent/30 transition-colors"
            >
                <RankBadge rank={rank} />
                <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                        <h3 className="text-lg font-bold truncate">{district.name}</h3>
                        <span className="text-xs text-muted-foreground truncate">{district.location}</span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        <div>
                            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">지분 평당가치</div>
                            <div className="text-lg font-black text-primary">
                                {fmt(district.landValuePerPyeong)}
                                <span className="text-xs font-normal text-muted-foreground ml-1">백만/평</span>
                            </div>
                        </div>
                        <div className="border-l border-border pl-4">
                            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">준공후 시세</div>
                            <div className="font-bold text-foreground/90">
                                {fmt(district.postCompletionValue)}
                                <span className="text-xs font-normal text-muted-foreground ml-1">백만/평</span>
                            </div>
                        </div>
                    </div>
                </div>
                <ChevronDown
                    className={cn("h-5 w-5 text-muted-foreground transition-transform duration-300", open && "rotate-180")}
                />
            </div>

            <div className="px-4 pb-4">
                <Bar
                    label="준공후가치"
                    value={district.postCompletionValue}
                    max={maxPV}
                    colorClass="bg-gradient-to-r from-blue-600 to-blue-400"
                    suffix="백만/평"
                />
                <Bar
                    label="공사비"
                    value={district.constructionCost}
                    max={15}
                    colorClass="bg-gradient-to-r from-red-700 to-red-500"
                    suffix="백만/평"
                />
                <Bar
                    label="지분가치"
                    value={district.landValuePerPyeong}
                    max={maxLV + 40}
                    colorClass="bg-gradient-to-r from-green-800 to-green-500"
                    suffix="백만/평"
                />
            </div>

            {open && (
                <div className="border-t border-border bg-muted/20 p-4 animate-in slide-in-from-top-2 duration-200">
                    <Button
                        onClick={(e) => {
                            e.stopPropagation()
                            onSimulate()
                        }}
                        className="w-full mb-4 font-bold bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 hover:from-blue-800 hover:to-blue-800 border-blue-700/50 shadow-lg shadow-blue-900/20"
                        size="lg"
                    >
                        📊 비례율 시뮬레이션
                    </Button>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                        {[
                            ["세대수", `${fmt(district.totalHouseholds)}세대`],
                            ["대지면적", `${fmt(district.landArea)}㎡`],
                            ["용적률", `${district.far}%`],
                            ["최고층", `${district.maxFloors}층`],
                            ["준공후 총가치", fmtJo(district.totalPostValue)],
                            ["총 건축비", fmtJo(district.totalConstructionCost)],
                            ["토지 총가치", fmtJo(district.totalLandValue)],
                            ["기준일", district.dataDate],
                        ].map(([label, value], idx) => (
                            <div key={idx} className="bg-background/50 rounded-md p-2 border border-border/50">
                                <div className="text-[10px] text-muted-foreground mb-1">{label}</div>
                                <div className="text-sm font-bold text-foreground">{value}</div>
                            </div>
                        ))}
                    </div>

                    <div className="mb-2">
                        <h4 className="text-xs font-bold text-muted-foreground mb-2">조합원 타입별 현황</h4>
                        <div className="overflow-x-auto rounded-md border border-border">
                            <table className="w-full text-xs text-left">
                                <thead className="bg-muted/50 text-muted-foreground font-medium border-b border-border">
                                    <tr>
                                        <th className="px-3 py-2">단지</th>
                                        <th className="px-3 py-2">타입</th>
                                        <th className="px-3 py-2 text-right">세대</th>
                                        <th className="px-3 py-2 text-right">지분(평)</th>
                                        <th className="px-3 py-2 text-right">종전(억)</th>
                                        <th className="px-3 py-2 text-right">KB(만)</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-border/50 bg-background/50">
                                    {district.rankTypes.map((t, idx) => (
                                        <tr key={idx} className="hover:bg-muted/50 transition-colors">
                                            <td className="px-3 py-2 font-medium text-foreground/80">{t.name}</td>
                                            <td className="px-3 py-2 text-muted-foreground">{t.pyeong}</td>
                                            <td className="px-3 py-2 text-right text-muted-foreground">{fmt(t.hh)}</td>
                                            <td className="px-3 py-2 text-right text-muted-foreground">{fmt(t.land, 2)}</td>
                                            <td className="px-3 py-2 text-right text-muted-foreground">{fmt(t.prev, 2)}</td>
                                            <td className="px-3 py-2 text-right font-bold text-primary">{fmt(t.kb, 0)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="text-[10px] text-muted-foreground text-right mt-2">
                        {district.source} · {district.priceNote} · {district.dataDate}
                    </div>
                </div>
            )}
        </Card>
    )
}
