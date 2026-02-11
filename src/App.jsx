import { useState } from "react"
import { DISTRICTS } from "@/data/districts"
import { RankingView } from "@/components/RankingView"
import { RatioSimView } from "@/components/RatioSimView"
import { ContribSimView } from "@/components/ContribSimView"

export default function App() {
  const [view, setView] = useState("ranking")
  const [distId, setDistId] = useState(null)
  const [openId, setOpenId] = useState(null)
  const [sortBy, setSortBy] = useState("landValue")

  // Slider state (per district)
  const [sliders, setSliders] = useState({})
  const dist = DISTRICTS.find(d => d.id === distId)

  function getSliders(d) {
    if (!d) return {}
    const k = d.id
    return sliders[k] || { pub: d.sim.defPub, mem: d.sim.defMem, cost: d.sim.defCost }
  }

  function setSlider(key, val) {
    if (!dist) return
    setSliders(prev => ({ ...prev, [dist.id]: { ...getSliders(dist), [key]: val } }))
  }

  const sl = dist ? getSliders(dist) : {}

  /* Ratio Simulation View */
  if (view === "ratio" && dist) {
    return (
      <RatioSimView
        district={dist}
        pub={sl.pub} setPub={v => setSlider("pub", v)}
        mem={sl.mem} setMem={v => setSlider("mem", v)}
        cost={sl.cost} setCost={v => setSlider("cost", v)}
        onBack={() => setView("ranking")}
        onContrib={() => setView("contrib")}
      />
    )
  }

  /* Contribution Simulation View */
  if (view === "contrib" && dist) {
    return (
      <ContribSimView
        district={dist}
        pub={sl.pub} setPub={v => setSlider("pub", v)}
        mem={sl.mem} setMem={v => setSlider("mem", v)}
        cost={sl.cost} setCost={v => setSlider("cost", v)}
        onBack={() => setView("ratio")}
      />
    )
  }

  /* Ranking View */
  return (
    <RankingView
      setDistId={setDistId}
      setView={setView}
      openId={openId}
      setOpenId={setOpenId}
      sortBy={sortBy}
      setSortBy={setSortBy}
    />
  )
}