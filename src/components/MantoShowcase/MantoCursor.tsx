import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

export type CursorMode = 'default' | 'look' | 'rail' | 'add'

export function MantoCursor({
  mode,
  containerActive,
}: {
  mode: CursorMode
  containerActive: boolean
}) {
  const [visible, setVisible] = useState(false)
  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const x = useSpring(rawX, { stiffness: 500, damping: 36, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 500, damping: 36, mass: 0.4 })

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return

    const handleMove = (e: PointerEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      setVisible(true)
    }

    const handleLeave = () => setVisible(false)

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerleave', handleLeave)
    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerleave', handleLeave)
    }
  }, [rawX, rawY])

  if (!containerActive || !visible) return null

  const size = mode === 'default' ? 18 : mode === 'add' ? 42 : 52
  const label =
    mode === 'look' ? '↔' : mode === 'rail' ? 'VIEW' : mode === 'add' ? '+' : ''

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className="manto-red-cursor"
    >
      {label}
    </motion.div>
  )
}
