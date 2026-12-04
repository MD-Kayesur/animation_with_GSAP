import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  LOOKBOOK_ENTRIES,
  RAIL_GARMENTS,
  type GarmentItem,
} from './mantoData'
import { MantoBagOverlay, type BagDropEvent } from './MantoBagOverlay'
import { MantoCursor, type CursorMode } from './MantoCursor'
import './MantoShowcase.css'

interface MantoBagEntry {
  key: string
  garment: GarmentItem
  size: string
  quantity: number
}

function HangerHookSvg() {
  return (
    <svg
      viewBox="0 0 120 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: 96, height: 28, flexShrink: 0 }}
    >
      <path
        d="M60 4 C60 0, 66 0, 66 5 C66 9, 60 10, 60 14 L60 18"
        stroke="#4D4942"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M60 16 L14 31 C11 32, 12 34, 16 34 L104 34 C108 34, 109 32, 106 31 Z"
        fill="#A97C50"
        stroke="#7E5731"
        strokeWidth="1"
      />
    </svg>
  )
}

export default function MantoShowcase() {
  const [activeLookIdx, setActiveLookIdx] = useState(0)
  const [carouselDirection, setCarouselDirection] = useState<1 | -1>(1)

  const [selectedRailGarment, setSelectedRailGarment] =
    useState<GarmentItem | null>(null)
  const [selectedSize, setSelectedSize] = useState<string>('M')

  const [bagItems, setBagItems] = useState<MantoBagEntry[]>([])
  const [activeDrops, setActiveDrops] = useState<BagDropEvent[]>([])
  const [isBagOpen, setIsBagOpen] = useState(false)
  const [checkedOut, setCheckedOut] = useState(false)
  const [bagPulse, setBagPulse] = useState(false)

  const [cursorMode, setCursorMode] = useState<CursorMode>('default')
  const [cursorActive, setCursorActive] = useState(false)

  const lookCardRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const railItemRefs = useRef<Record<string, HTMLDivElement | null>>({})
  const spotlightGarmentRef = useRef<HTMLDivElement | null>(null)

  const activeLook = LOOKBOOK_ENTRIES[activeLookIdx]
  const prevLookIdx =
    (activeLookIdx - 1 + LOOKBOOK_ENTRIES.length) % LOOKBOOK_ENTRIES.length
  const nextLookIdx = (activeLookIdx + 1) % LOOKBOOK_ENTRIES.length

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems],
  )

  const bagSubtotal = useMemo(
    () =>
      bagItems.reduce(
        (sum, item) => sum + item.garment.price * item.quantity,
        0,
      ),
    [bagItems],
  )

  const stepLook = useCallback((dir: 1 | -1) => {
    setCarouselDirection(dir)
    setActiveLookIdx(
      (prev) => (prev + dir + LOOKBOOK_ENTRIES.length) % LOOKBOOK_ENTRIES.length,
    )
  }, [])

  const addToBagImmediate = useCallback((garment: GarmentItem, size: string) => {
    const key = `${garment.id}-${size}`
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }
      return [...prev, { key, garment, size, quantity: 1 }]
    })
    setBagPulse(true)
    window.setTimeout(() => setBagPulse(false), 380)
  }, [])

  const triggerBagDrop = useCallback(
    (garment: GarmentItem, sourceEl: HTMLElement | null, size = 'M') => {
      const rect = sourceEl?.getBoundingClientRect()
      const dropId = `${garment.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`

      const fromLeft = rect ? rect.left : window.innerWidth * 0.5 - 60
      const fromTop = rect ? rect.top : window.innerHeight * 0.35
      const fromWidth = rect ? rect.width : 120
      const fromHeight = rect ? rect.height : 160

      setActiveDrops((prev) => [
        ...prev,
        {
          id: dropId,
          garment,
          fromLeft,
          fromTop,
          fromWidth,
          fromHeight,
        },
      ])

      window.setTimeout(() => {
        addToBagImmediate(garment, size)
      }, 500)

      window.setTimeout(() => {
        setActiveDrops((prev) => prev.filter((d) => d.id !== dropId))
      }, 980)
    },
    [addToBagImmediate],
  )

  const handleCompleteLook = () => {
    activeLook.garments.forEach((garment, idx) => {
      window.setTimeout(() => {
        triggerBagDrop(garment, lookCardRefs.current[garment.id] ?? null, 'M')
      }, idx * 140)
    })
  }

  const handleSelectRailGarment = (garment: GarmentItem) => {
    setSelectedRailGarment(garment)
    setSelectedSize(garment.sizes.includes('M') ? 'M' : garment.sizes[0])
  }

  const handleAddFromRail = () => {
    if (!selectedRailGarment) return
    const sourceEl =
      spotlightGarmentRef.current ??
      railItemRefs.current[selectedRailGarment.id] ??
      null
    triggerBagDrop(selectedRailGarment, sourceEl, selectedSize)
  }

  const updateBagQuantity = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const handleCheckout = () => {
    setCheckedOut(true)
    setBagItems([])
    window.setTimeout(() => {
      setCheckedOut(false)
      setIsBagOpen(false)
    }, 1600)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsBagOpen(false)
        setSelectedRailGarment(null)
      } else if (e.key === 'ArrowRight') {
        stepLook(1)
      } else if (e.key === 'ArrowLeft') {
        stepLook(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [stepLook])

  const completeLookTotal = activeLook.garments.reduce(
    (sum, g) => sum + g.price,
    0,
  )

  return (
    <div
      onMouseEnter={() => setCursorActive(true)}
      onMouseLeave={() => setCursorActive(false)}
      className="manto-root"
    >
      <MantoCursor mode={cursorMode} containerActive={cursorActive} />
      <MantoBagOverlay activeDrops={activeDrops} />

      <div className="manto-header">
        <div className="manto-header-inner">
          <span className="manto-wordmark">MANTO</span>

          <nav className="manto-subnav" aria-label="MANTO sections">
            <a href="#manto-lookbook">Lookbook</a>
            <a href="#manto-rail">The Rail</a>
          </nav>

          <motion.button
            type="button"
            onClick={() => setIsBagOpen(true)}
            animate={bagPulse ? { scale: [1, 1.15, 1] } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            className="manto-bag-btn"
          >
            <span>Bag</span>
            <span className="manto-bag-count">{totalBagCount}</span>
          </motion.button>
        </div>
      </div>

      <section id="manto-lookbook" className="manto-lookbook">
        <div
          onMouseEnter={() => setCursorMode('look')}
          onMouseLeave={() => setCursorMode('default')}
          className="manto-carousel-col"
        >
          <div className="manto-carousel-meta">
            <span>Autumn / Atelier Collection</span>
            <span>
              0{activeLookIdx + 1} / 0{LOOKBOOK_ENTRIES.length}
            </span>
          </div>

          <div className="manto-stage">
            <motion.button
              type="button"
              onClick={() => stepLook(-1)}
              aria-label="Previous look"
              animate={{ x: '-96%', scale: 0.72, opacity: 0.48 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="manto-side-model"
            >
              <img
                src={LOOKBOOK_ENTRIES[prevLookIdx].modelImage}
                alt={LOOKBOOK_ENTRIES[prevLookIdx].title}
                className="manto-model-img"
              />
            </motion.button>

            <AnimatePresence mode="popLayout" custom={carouselDirection}>
              <motion.div
                key={activeLook.id}
                custom={carouselDirection}
                initial={{
                  x: carouselDirection * 120,
                  scale: 0.78,
                  opacity: 0,
                  filter: 'blur(8px)',
                }}
                animate={{
                  x: 0,
                  scale: 1,
                  opacity: 1,
                  filter: 'blur(0px)',
                }}
                exit={{
                  x: carouselDirection * -120,
                  scale: 0.78,
                  opacity: 0,
                  filter: 'blur(8px)',
                }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 26,
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45) stepLook(1)
                  else if (info.offset.x > 45) stepLook(-1)
                }}
                className="manto-active-model"
              >
                <img
                  src={activeLook.modelImage}
                  alt={activeLook.title}
                  className="manto-model-img"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={() => stepLook(1)}
              aria-label="Next look"
              animate={{ x: '96%', scale: 0.72, opacity: 0.48 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="manto-side-model"
            >
              <img
                src={LOOKBOOK_ENTRIES[nextLookIdx].modelImage}
                alt={LOOKBOOK_ENTRIES[nextLookIdx].title}
                className="manto-model-img"
              />
            </motion.button>
          </div>

          <div className="manto-carousel-controls">
            <div className="manto-arrow-group">
              <button
                type="button"
                onClick={() => stepLook(-1)}
                className="manto-arrow-btn"
                aria-label="Previous look"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => stepLook(1)}
                className="manto-arrow-btn"
                aria-label="Next look"
              >
                →
              </button>
            </div>

            <div className="manto-dots">
              {LOOKBOOK_ENTRIES.map((look, i) => (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => {
                    setCarouselDirection(i > activeLookIdx ? 1 : -1)
                    setActiveLookIdx(i)
                  }}
                  aria-label={`Select ${look.code}`}
                  className={`manto-dot ${i === activeLookIdx ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="manto-look-details">
          <div>
            <div className="manto-look-head">
              <div>
                <p className="manto-eyebrow">The Look</p>
                <AnimatePresence mode="wait">
                  <motion.h1
                    key={activeLook.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="manto-look-title"
                  >
                    {activeLook.code} — {activeLook.title}
                  </motion.h1>
                </AnimatePresence>
              </div>
              <span className="manto-look-sub">{activeLook.subtitle}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeLook.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="manto-garment-grid"
              >
                {activeLook.garments.map((garment) => (
                  <div key={garment.id} className="manto-garment-card">
                    <div
                      ref={(el) => {
                        lookCardRefs.current[garment.id] = el
                      }}
                      className="manto-garment-preview"
                    >
                      <img
                        src={garment.image}
                        alt={garment.name}
                        className="manto-garment-img"
                      />
                    </div>

                    <div>
                      <h2 className="manto-garment-name">{garment.name}</h2>
                      <p className="manto-garment-price">£{garment.price}</p>
                    </div>

                    <button
                      type="button"
                      onMouseEnter={() => setCursorMode('add')}
                      onMouseLeave={() => setCursorMode('default')}
                      onClick={() =>
                        triggerBagDrop(
                          garment,
                          lookCardRefs.current[garment.id] ?? null,
                          'M',
                        )
                      }
                      className="manto-add-btn"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="manto-complete-wrap">
            <button
              type="button"
              onMouseEnter={() => setCursorMode('add')}
              onMouseLeave={() => setCursorMode('default')}
              onClick={handleCompleteLook}
              className="manto-complete-btn"
            >
              <span>Complete The Look</span>
              <span style={{ fontFamily: 'var(--mono)' }}>
                Add All (£{completeLookTotal})
              </span>
            </button>
            <p className="manto-scroll-hint">
              Scroll down to explore &ldquo;The Rail&rdquo; ↓
            </p>
          </div>
        </div>
      </section>

      <section id="manto-rail" className="manto-rail-section">
        <div className="manto-rail-rod-wrap">
          <div className="manto-rail-rod" />

          <div className="manto-rail-garments">
            {RAIL_GARMENTS.map((garment) => {
              const isFocused = selectedRailGarment?.id === garment.id
              const anotherFocused =
                selectedRailGarment !== null && !isFocused

              return (
                <motion.button
                  key={garment.id}
                  type="button"
                  onMouseEnter={() => setCursorMode('rail')}
                  onMouseLeave={() => setCursorMode('default')}
                  onClick={() => handleSelectRailGarment(garment)}
                  animate={{
                    opacity: anotherFocused ? 0.2 : 1,
                    scale: isFocused ? 1.08 : anotherFocused ? 0.92 : 1,
                    filter: anotherFocused ? 'blur(4px)' : 'blur(0px)',
                  }}
                  whileHover={
                    selectedRailGarment
                      ? undefined
                      : { rotate: [0, -2, 1.5, 0], y: 3 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                  }}
                  className="manto-rail-item"
                >
                  <HangerHookSvg />
                  <div
                    ref={(el) => {
                      railItemRefs.current[garment.id] = el
                    }}
                    className="manto-rail-item-art"
                  >
                    <img
                      src={garment.image}
                      alt={garment.name}
                      className="manto-garment-img"
                    />
                  </div>
                  <span className="manto-rail-item-label">{garment.name}</span>
                </motion.button>
              )
            })}
          </div>
        </div>

        <AnimatePresence>
          {selectedRailGarment && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="manto-spotlight-backdrop"
            >
              <div className="manto-spotlight-card">
                <button
                  type="button"
                  onClick={() => setSelectedRailGarment(null)}
                  aria-label="Close garment spotlight"
                  className="manto-spotlight-close"
                >
                  ✕
                </button>

                <motion.div
                  initial={{ scale: 0.72, y: -30, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  exit={{ scale: 0.72, y: -20, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                  className="manto-spotlight-visual"
                >
                  <div className="manto-spotlight-rod" />
                  <HangerHookSvg />
                  <div
                    ref={spotlightGarmentRef}
                    className="manto-spotlight-garment"
                  >
                    <img
                      src={selectedRailGarment.image}
                      alt={selectedRailGarment.name}
                      className="manto-garment-img"
                    />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ x: 24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 24, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="manto-spotlight-info"
                >
                  <div>
                    <p className="manto-spotlight-tag">On The Rail</p>
                    <h3 className="manto-spotlight-name">
                      {selectedRailGarment.name}
                    </h3>
                    <p className="manto-spotlight-price">
                      £{selectedRailGarment.price}
                    </p>
                  </div>

                  <p className="manto-spotlight-desc">
                    {selectedRailGarment.description}
                  </p>

                  <div>
                    <p className="manto-eyebrow" style={{ marginBottom: 8 }}>
                      Select Size
                    </p>
                    <div className="manto-size-row">
                      {selectedRailGarment.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`manto-size-btn ${selectedSize === size ? 'is-active' : ''}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="manto-spotlight-actions">
                    <button
                      type="button"
                      onMouseEnter={() => setCursorMode('add')}
                      onMouseLeave={() => setCursorMode('default')}
                      onClick={handleAddFromRail}
                      className="manto-primary-bag-btn"
                    >
                      Add to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedRailGarment(null)}
                      className="manto-secondary-btn"
                    >
                      Back to Rail
                    </button>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="manto-rail-footer">
          <h2 className="manto-rail-heading">The Rail</h2>
          <p className="manto-rail-copy">
            Click any hanging garment on the rail to inspect the piece, choose
            your size, and drop it straight into the MANTO bag.
          </p>
        </div>
      </section>

      <AnimatePresence>
        {isBagOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBagOpen(false)}
              className="manto-drawer-backdrop"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 32 }}
              aria-label="MANTO Shopping Bag"
              className="manto-drawer-panel"
            >
              <div className="manto-drawer-header">
                <div>
                  <h3 style={{ margin: 0, fontSize: '0.85rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                    MANTO Bag ({totalBagCount})
                  </h3>
                  <p style={{ margin: '4px 0 0', fontSize: '0.75rem', color: '#6B675E' }}>
                    Complimentary express atelier delivery
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBagOpen(false)}
                  aria-label="Close bag"
                  className="manto-arrow-btn"
                >
                  ✕
                </button>
              </div>

              <div className="manto-drawer-body">
                {checkedOut ? (
                  <div style={{ margin: 'auto', textAlign: 'center' }}>
                    <p style={{ fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      ✓ Order Confirmed
                    </p>
                    <p style={{ marginTop: 6, fontSize: '0.8rem', color: '#6B675E' }}>
                      Thank you for shopping with MANTO.
                    </p>
                  </div>
                ) : bagItems.length === 0 ? (
                  <div style={{ margin: 'auto', textAlign: 'center', maxWidth: 260 }}>
                    <p style={{ fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '0.85rem' }}>
                      Your Bag is Empty
                    </p>
                    <p style={{ marginTop: 6, fontSize: '0.78rem', color: '#6B675E' }}>
                      Add any piece from the Lookbook or click a garment on
                      &ldquo;The Rail&rdquo; to see it drop into your bag.
                    </p>
                  </div>
                ) : (
                  bagItems.map(({ key, garment, size, quantity }) => (
                    <div key={key} className="manto-drawer-item">
                      <div className="manto-drawer-thumb" style={{ padding: 0, overflow: 'hidden' }}>
                        <img
                          src={garment.image}
                          alt={garment.name}
                          className="manto-garment-img"
                        />
                      </div>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 600 }}>
                          {garment.name}
                        </p>
                        <p style={{ margin: '2px 0 0', fontSize: '0.7rem', color: '#6B675E', textTransform: 'uppercase' }}>
                          Size {size} • £{garment.price}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                          <button
                            type="button"
                            onClick={() => updateBagQuantity(key, -1)}
                            className="manto-size-btn"
                            style={{ height: 24, minWidth: 24, padding: 0 }}
                          >
                            -
                          </button>
                          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', fontWeight: 600 }}>
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateBagQuantity(key, 1)}
                            className="manto-size-btn"
                            style={{ height: 24, minWidth: 24, padding: 0 }}
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <span style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', fontWeight: 600 }}>
                        £{garment.price * quantity}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {bagItems.length > 0 && !checkedOut && (
                <div className="manto-drawer-footer">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.16em', color: '#6B675E' }}>
                      Subtotal
                    </span>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: '1rem' }}>
                      £{bagSubtotal.toLocaleString()}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckout}
                    className="manto-primary-bag-btn"
                  >
                    Checkout • £{bagSubtotal.toLocaleString()}
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
