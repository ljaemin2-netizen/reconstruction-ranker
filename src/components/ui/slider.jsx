import * as React from "react"
import { cn } from "@/lib/utils"

const Slider = React.forwardRef(({ className, value, min, max, step, onChange, color, ...props }, ref) => {
    const percentage = ((value - min) / (max - min)) * 100

    return (
        <div className={cn("relative flex w-full touch-none select-none items-center", className)}>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="absolute w-full h-full opacity-0 z-10 cursor-pointer"
                ref={ref}
                {...props}
            />
            <div className="relative h-2 w-full grow overflow-hidden rounded-full bg-secondary">
                <div
                    className="absolute h-full transition-all"
                    style={{ width: `${percentage}%`, backgroundColor: color || "hsl(var(--primary))" }}
                />
            </div>
            <div
                className="absolute h-5 w-5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors pointer-events-none"
                style={{ left: `calc(${percentage}% - 10px)`, borderColor: color || "hsl(var(--primary))" }}
            />
        </div>
    )
})
Slider.displayName = "Slider"

export { Slider }
