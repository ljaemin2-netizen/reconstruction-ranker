import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { fmt } from "@/lib/calc"

export function SliderPanel({ sim, pub, setPub, mem, setMem, cost, setCost }) {
    const s = sim
    const reset = () => {
        setPub(s.defPub)
        setMem(s.defMem)
        setCost(s.defCost)
    }

    return (
        <Card className="bg-card border-border mb-4 p-5">
            <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold text-foreground">📊 변수 조정</span>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={reset}
                    className="h-7 text-xs border-border bg-background text-muted-foreground hover:text-foreground"
                >
                    초기화
                </Button>
            </div>

            <div className="space-y-6">
                <SliderItem
                    label="일반분양가"
                    value={pub}
                    onChange={setPub}
                    min={Math.round(s.defPub * 0.5)}
                    max={Math.round(s.defPub * 4)}
                    step={1}
                    unit="백만/평"
                    color="#3b82f6" // blue-500
                    source={`기본 ${fmt(s.defPub)} (${s.pubSrc})`}
                />
                <SliderItem
                    label="조합원분양가"
                    value={mem}
                    onChange={setMem}
                    min={Math.round(s.defMem * 0.5)}
                    max={Math.round(s.defMem * 4)}
                    step={1}
                    unit="백만/평"
                    color="#22c55e" // green-500
                    source={`기본 ${fmt(s.defMem, 2)} (${s.memSrc})`}
                />
                <SliderItem
                    label="공사비 (연면적)"
                    value={cost}
                    onChange={setCost}
                    min={Math.round(s.defCost * 0.5 * 10) / 10}
                    max={Math.round(s.defCost * 2 * 10) / 10}
                    step={0.1}
                    unit="백만/평"
                    color="#ef4444" // red-500
                    source={`기본 ${fmt(s.defCost, 1)} (${s.costSrc})`}
                />
            </div>
        </Card>
    )
}

function SliderItem({ label, value, onChange, min, max, step, unit, source, color }) {
    return (
        <div>
            <div className="flex justify-between items-baseline mb-2">
                <span className="text-sm font-bold text-muted-foreground">{label}</span>
                <div className="text-right">
                    <span className="text-xl font-black tracking-tight mr-1" style={{ color: color }}>
                        {fmt(value, step < 1 ? 1 : 0)}
                    </span>
                    <span className="text-xs text-muted-foreground">{unit}</span>
                </div>
            </div>
            <div className="relative mb-2">
                <Slider
                    value={value}
                    onChange={onChange}
                    min={min}
                    max={max}
                    step={step}
                    color={color}
                    className="py-2"
                />
            </div>
            <div className="flex justify-between text-[10px] text-muted-foreground font-medium">
                <span>{fmt(min, step < 1 ? 1 : 0)}</span>
                <span className="text-primary/70">{source}</span>
                <span>{fmt(max, step < 1 ? 1 : 0)}</span>
            </div>
        </div>
    )
}
