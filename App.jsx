import { motion } from "motion/react"
import { useState } from "react"

export default function LayoutAnimation() {
  const [isOn, setIsOn] = useState(false)

  const toggleSwitch = () => setIsOn(!isOn)

  return (
    <button
      style={{
        ...container,
        justifyContent: isOn ? "flex-end" : "flex-start", // moves right when ON
      }}
      onClick={toggleSwitch}
    >
      <motion.div
        style={handle}
        layout
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
          bounce: 0.2,
        }}
      />
    </button>
  )
}

/* ===== Styles ===== */
const container = {
  width: 100,
  height: 50,
  backgroundColor: "#e0e0e048", // fallback for var(--hue-3-transparent)
  borderRadius: 50,
  cursor: "pointer",
  display: "flex",
  padding: 5,
  boxSizing: "border-box",
}

const handle = {
  width: 40,
  height: 40,
  backgroundColor: "#9911ff",
  borderRadius: "50%",
}
