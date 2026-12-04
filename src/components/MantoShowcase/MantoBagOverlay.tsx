import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { GarmentItem } from './mantoData'

export interface BagDropEvent {
  id: string
  garment: GarmentItem
  fromLeft: number
  fromTop: number
  fromWidth: number
  fromHeight: number
}

export function MantoBagOverlay({
  activeDrops,
}: {
  activeDrops: BagDropEvent[]
}) {
  const [bagBouncing, setBagBouncing] = useState(false)
  const [viewport, setViewport] = useState({ width: 1280, height: 800 })

  useEffect(() => {
    const syncViewport = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }
    syncViewport()
    window.addEventListener('resize', syncViewport)
    return () => window.removeEventListener('resize', syncViewport)
  }, [])

  useEffect(() => {
    if (activeDrops.length === 0) return
    const bounceTimer = window.setTimeout(() => {
      setBagBouncing(true)
      window.setTimeout(() => setBagBouncing(false), 320)
    }, 480)
    return () => window.clearTimeout(bounceTimer)
  }, [activeDrops])

  const bagVisible = activeDrops.length > 0
  const bagWidth = Math.min(240, viewport.width * 0.56)
  const bagHeight = bagWidth * 1.05
  const bagCenterX = viewport.width / 2
  const bagMouthY =
    viewport.height - Math.max(48, viewport.height * 0.08) - bagHeight * 0.62

  return (
    <AnimatePresence>
      {bagVisible && (
        <div aria-hidden="true" className="manto-bag-portal">
          <motion.div
            initial={{ y: 260, opacity: 0, scale: 0.85 }}
            animate={{
              y: bagBouncing ? 10 : 0,
              opacity: 1,
              scale: bagBouncing ? 1.04 : 1,
            }}
            exit={{ y: 260, opacity: 0, scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            style={{
              width: bagWidth,
              height: bagHeight,
              bottom: Math.max(28, viewport.height * 0.06),
            }}
            className="manto-bag-layer"
          >
            <svg
              viewBox="0 0 260 270"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                width: '100%',
                height: '100%',
                filter: 'drop-shadow(0 30px 45px rgba(0,0,0,0.22))',
              }}
            >
              <path
                d="M92 66 C92 22, 168 22, 168 66"
                stroke="#C9C3B8"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path d="M42 64 L218 64 L228 240 L32 240 Z" fill="#D7D2C9" />
              <path d="M42 64 L64 78 L196 78 L218 64 Z" fill="#B8B1A6" />
            </svg>
          </motion.div>

          {activeDrops.map((drop) => {
            const targetWidth = bagWidth * 0.58
            const targetHeight = targetWidth * 1.2
            const dx =
              bagCenterX -
              targetWidth / 2 -
              drop.fromLeft -
              (drop.fromWidth - targetWidth) / 2
            const entryY = bagMouthY - targetHeight * 0.68 - drop.fromTop
            const settleY = bagMouthY - targetHeight * 0.06 - drop.fromTop

            return (
              <motion.div
                key={drop.id}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 1,
                  rotate: 0,
                  opacity: 1,
                }}
                animate={{
                  x: [0, dx * 0.72, dx, dx],
                  y: [0, entryY - 36, entryY, settleY],
                  scale: [1, 0.88, 0.7, 0.52],
                  rotate: [0, dx >= 0 ? 5 : -5, 0, 0],
                  opacity: [1, 1, 1, 0],
                }}
                transition={{
                  duration: 0.76,
                  times: [0, 0.35, 0.65, 1],
                  ease: ['easeOut', 'easeInOut', 'easeIn'],
                }}
                style={{
                  position: 'fixed',
                  left: drop.fromLeft,
                  top: drop.fromTop,
                  width: drop.fromWidth,
                  height: drop.fromHeight,
                  transformOrigin: 'center center',
                  overflow: 'hidden',
                  borderRadius: 8,
                  border: '1px solid #d4cfc5',
                  background: '#ffffff',
                  boxShadow: '0 18px 28px rgba(0, 0, 0, 0.2)',
                }}
              >
                <img
                  src={drop.garment.image}
                  alt={drop.garment.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </motion.div>
            )
          })}

          <motion.div
            initial={{ y: 260, opacity: 0, scale: 0.85 }}
            animate={{
              y: bagBouncing ? 10 : 0,
              opacity: 1,
              scale: bagBouncing ? 1.04 : 1,
            }}
            exit={{ y: 260, opacity: 0, scale: 0.88 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            style={{
              width: bagWidth,
              height: bagHeight,
              bottom: Math.max(28, viewport.height * 0.06),
            }}
            className="manto-bag-layer"
          >
            <svg
              viewBox="0 0 260 270"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: '100%' }}
            >
              <path
                d="M38 78 L200 78 L208 248 L30 248 Z"
                fill="#FBF9F5"
                stroke="#DFDAD0"
                strokeWidth="1.2"
              />
              <path
                d="M200 78 L222 64 L230 232 L208 248 Z"
                fill="#EAE5DC"
                stroke="#DFDAD0"
                strokeWidth="1.2"
              />
              <path
                d="M200 78 L215 160 L208 248"
                stroke="#D6CFC4"
                strokeWidth="1"
              />
              <path
                d="M84 82 C84 36, 154 36, 154 82"
                stroke="#DCD7CD"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="84" cy="88" r="2.5" fill="#B6AFA4" />
              <circle cx="154" cy="88" r="2.5" fill="#B6AFA4" />
              <text
                x="119"
                y="165"
                textAnchor="middle"
                fill="#111111"
                fontSize="21"
                fontWeight="700"
                letterSpacing="4"
                fontFamily="system-ui, -apple-system, sans-serif"
              >
                MANTO
              </text>
            </svg>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
