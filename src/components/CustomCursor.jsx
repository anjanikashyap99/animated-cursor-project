import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

/**
 * CustomCursor
 * A single engine that renders one of five animated cursor styles.
 * Drop it once near the root of your app and control the active
 * style with the `mode` prop (see CursorSwitcher for the picker UI).
 *
 * Modes: "ring" | "blob" | "trail" | "magnetic" | "text"
 */
export default function CustomCursor({ mode = 'ring' }) {
  const [isTouch, setIsTouch] = useState(false)
  const [isDown, setIsDown] = useState(false)
  const [target, setTarget] = useState(null) // el.dataset.cursor value when hovering an interactive el
  const [trail, setTrail] = useState([])

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  // Two springs at different stiffness give the "dot leads, ring follows" feel
  const ringX = useSpring(x, { damping: 28, stiffness: 300, mass: 0.6 })
  const ringY = useSpring(y, { damping: 28, stiffness: 300, mass: 0.6 })
  const blobX = useSpring(x, { damping: 14, stiffness: 180, mass: 0.9 })
  const blobY = useSpring(y, { damping: 14, stiffness: 180, mass: 0.9 })

  const lastPos = useRef({ x: 0, y: 0, t: Date.now() })
  const [stretch, setStretch] = useState({ scaleX: 1, scaleY: 1, angle: 0 })

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches
    setIsTouch(coarse)
    if (coarse) return

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)

      // velocity-based stretch for the blob mode
      const now = Date.now()
      const dt = Math.max(now - lastPos.current.t, 1)
      const dx = e.clientX - lastPos.current.x
      const dy = e.clientY - lastPos.current.y
      const speed = Math.min(Math.hypot(dx, dy) / dt, 2.2)
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI
      setStretch({
        scaleX: 1 + speed * 0.55,
        scaleY: Math.max(1 - speed * 0.22, 0.6),
        angle,
      })
      lastPos.current = { x: e.clientX, y: e.clientY, t: now }

      // particle trail sample
      setTrail((prev) => {
        const next = [...prev, { x: e.clientX, y: e.clientY, id: now + Math.random() }]
        return next.slice(-9)
      })

      const el = e.target.closest?.('[data-cursor]')
      setTarget(el ? el.dataset.cursor : null)
    }

    const down = () => setIsDown(true)
    const up = () => setIsDown(false)
    const leave = () => {
      x.set(-100)
      y.set(-100)
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    window.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('mouseleave', leave)
    }
  }, [x, y])

  useEffect(() => {
    document.body.classList.toggle('cursor-none', !isTouch)
    return () => document.body.classList.remove('cursor-none')
  }, [isTouch])

  if (isTouch) return null

  const isLink = Boolean(target)

  return (
    <div className="cc-root" aria-hidden="true">
      {mode === 'ring' && (
        <>
          <motion.div
            className="cc-dot"
            style={{ x, y }}
            animate={{ scale: isDown ? 0.6 : 1 }}
            transition={{ duration: 0.15 }}
          />
          <motion.div
            className="cc-ring"
            style={{ x: ringX, y: ringY }}
            animate={{
              scale: isLink ? 1.8 : isDown ? 0.85 : 1,
              opacity: isLink ? 0.9 : 0.55,
            }}
            transition={{ duration: 0.25 }}
          />
        </>
      )}

      {mode === 'blob' && (
        <motion.div
          className="cc-blob"
          style={{ x: blobX, y: blobY }}
          animate={{
            scaleX: isLink ? 2.2 : stretch.scaleX,
            scaleY: isLink ? 2.2 : stretch.scaleY,
            rotate: stretch.angle,
            opacity: isDown ? 0.7 : 1,
          }}
          transition={{ type: 'spring', damping: 16, stiffness: 220 }}
        />
      )}

      {mode === 'trail' && (
        <>
          {trail.map((p, i) => (
            <motion.div
              key={p.id}
              className="cc-particle"
              initial={{ x: p.x, y: p.y, opacity: 0.6, scale: 1 }}
              animate={{ opacity: 0, scale: 0.2 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              style={{
                left: 0,
                top: 0,
                background:
                  i % 2 === 0 ? 'var(--accent-cyan)' : 'var(--accent-pink)',
              }}
            />
          ))}
          <motion.div className="cc-dot cc-dot--small" style={{ x, y }} />
        </>
      )}

      {mode === 'magnetic' && (
        <motion.div className="cc-crosshair" style={{ x: ringX, y: ringY }}>
          <motion.span
            className="cc-crosshair__line cc-crosshair__line--h"
            animate={{ opacity: isLink ? 0 : 1, width: isLink ? 0 : 18 }}
          />
          <motion.span
            className="cc-crosshair__line cc-crosshair__line--v"
            animate={{ opacity: isLink ? 0 : 1, height: isLink ? 0 : 18 }}
          />
          <motion.span
            className="cc-crosshair__core"
            animate={{ scale: isLink ? 1 : 0.4, opacity: isLink ? 1 : 0.8 }}
          />
        </motion.div>
      )}

      {mode === 'text' && (
        <motion.div
          className="cc-label-wrap"
          style={{ x: ringX, y: ringY }}
          animate={{ scale: isDown ? 0.9 : 1 }}
        >
          <AnimatePresence mode="wait">
            {isLink ? (
              <motion.div
                key={target}
                className="cc-label"
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.18 }}
              >
                {target}
              </motion.div>
            ) : (
              <motion.div
                key="dot"
                className="cc-label-dot"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}
