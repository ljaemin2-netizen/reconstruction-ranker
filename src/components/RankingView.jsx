import { useState, useMemo } from "react"
import { DISTRICTS } from "@/data/districts"
import { DistrictCard } from "@/components/DistrictCard"
import { Button } from "@/components/ui/button"

export function RankingView({ setDistId, setView, openId, setOpenId, sortBy, setSortBy }) {
    const sorted = useMemo(() => {
        return [...DISTRICTS].sort((a, b) => {
            if (sortBy === "landValue") return b.landValuePerPyeong - a.landValuePerPyeong
            if (sortBy === "postValue") return b.postCompletionValue - a.postCompletionValue
            return (a.constructionCost / a.postCompletionValue) - (b.constructionCost / b.postCompletionValue)
        })
    }, [sortBy])

    const maxLV = Math.max(...DISTRICTS.map(d => d.landValuePerPyeong))
    const maxPV = Math.max(...DISTRICTS.map(d => d.postCompletionValue))

    const sortOptions = [
        { k: "landValue", l: "지분가치순" },
        { k: "postValue", l: "준공후가치순" },
        { k: "costEff", l: "비용효율순" },
    ]

    return (
        <div className="min-h-screen bg-background text-foreground pb-10">
            <header className="bg-gradient-to-b from-card to-background border-b border-border p-5 sticky top-0 z-20 backdrop-blur-md bg-opacity-90">
                <div className="max-w-3xl mx-auto">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-lg font-black text-white shadow-lg shadow-blue-500/30">
                            R
                        </div>
                        <h1 className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-muted-foreground">
                            재건축 랭커
                        </h1>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4 font-medium">
                        재건축 완공 전제 · 조합원 지분 평당 토지가치 기준
                    </p>
                    <div className="flex gap-2">
                        {sortOptions.map(s => (
                            <Button
                                key={s.k}
                                variant={sortBy === s.k ? "default" : "secondary"}
                                size="sm"
                                onClick={() => setSortBy(s.k)}
                                className={sortBy === s.k ? "bg-primary text-primary-foreground shadow-md" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}
                            >
                                {s.l}
                            </Button>
                        ))}
                    </div>
                </div>
            </header>

            <main className="max-w-3xl mx-auto p-4 space-y-4">
                {sorted.map((d, i) => (
                    <DistrictCard
                        key={d.id}
                        district={d}
                        rank={i + 1}
                        maxLV={maxLV}
                        maxPV={maxPV}
                        open={openId === d.id}
                        onToggle={() => setOpenId(openId === d.id ? null : d.id)}
                        onSimulate={() => {
                            setDistId(d.id)
                            setView("ratio")
                        }}
                    />
                ))}

                <div className="bg-card border border-border rounded-xl p-4 text-[10px] text-muted-foreground leading-relaxed mt-8">
                    <div className="font-bold text-foreground/80 mb-2">📌 랭킹 산출 기준</div>
                    <p>• <b className="text-primary">지분 평당가치</b> = 준공후가치 − 공사비 − 기타 → 조합원 대지지분 평당 환산</p>
                    <div className="mt-2 text-destructive/80">⚠️ 투자 권유가 아닙니다. MVP v0.3</div>
                </div>
            </main>
        </div>
    )
}
