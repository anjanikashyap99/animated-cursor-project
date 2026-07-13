import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function MagneticButton({ children, label = 'go', className = '', as = 'button', ...rest }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 150, damping: 12 })
  const springY = useSpring(y, { stiffness: 150, damping: 12 })

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * 0.4)
    y.set(relY * 0.4)
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  const Comp = motion[as] ?? motion.button

  return (
    <Comp
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      data-cursor={label}
      {...rest}
    >
      {children}
    </Comp>
  )
}
