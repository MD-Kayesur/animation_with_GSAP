import { useEffect, useRef, useState, type ReactNode } from 'react'
import './TubesBackground.css'

interface TubesInstance {
  tubes: {
    setColors: (colors: string[]) => void
    setLightsColors: (colors: string[]) => void
  }
  dispose?: () => void
}

const randomColors = (count: number): string[] => {
  return Array.from({ length: count }, () =>
    '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')
  )
}

export interface TubesBackgroundProps {
  children?: ReactNode
  className?: string
  enableClickInteraction?: boolean
  /** Custom initial hex colors for the 3 tubes */
  initialTubeColors?: [string, string, string]
  /** Custom initial hex colors for the 4 point lights */
  initialLightColors?: [string, string, string, string]
  /** Light intensity (default: 200) */
  lightIntensity?: number
}

export function TubesBackground({
  children,
  className = '',
  enableClickInteraction = true,
  initialTubeColors = ['#f967fb', '#53bc28', '#6958d5'],
  initialLightColors = ['#83f36e', '#fe8a2e', '#ff008a', '#60aed5'],
  lightIntensity = 200,
}: TubesBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const tubesRef = useRef<TubesInstance | null>(null)
  const initialConfigRef = useRef({
    initialTubeColors,
    initialLightColors,
    lightIntensity,
  })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    let isMounted = true
    const {
      initialTubeColors: tubeColors,
      initialLightColors: lightColors,
      lightIntensity: intensity,
    } = initialConfigRef.current

    const initTubes = async () => {
      if (!canvasRef.current || typeof window === 'undefined') return

      try {
        const tubesModule = await import(
          /* @vite-ignore */
          'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js'
        )
        const TubesCursor = tubesModule.default

        if (!isMounted || !canvasRef.current) return

        tubesRef.current = TubesCursor(canvasRef.current, {
          tubes: {
            colors: tubeColors,
            lights: {
              intensity,
              colors: lightColors,
            },
          },
        })

        setIsLoaded(true)
      } catch (error) {
        console.error('Failed to initialize TubesBackground:', error)
      }
    }

    initTubes()

    return () => {
      isMounted = false
      // Clean up WebGL resources and event listeners if exposed by the instance
      if (tubesRef.current?.dispose) {
        tubesRef.current.dispose()
      }
      tubesRef.current = null
    }
  }, [])

  const handleContainerClick = () => {
    if (!enableClickInteraction || !tubesRef.current) return

    tubesRef.current.tubes.setColors(randomColors(3))
    tubesRef.current.tubes.setLightsColors(randomColors(4))
  }

  return (
    <div
      onClick={handleContainerClick}
      className={`tubes-bg-container ${enableClickInteraction ? 'is-clickable' : ''} ${className}`.trim()}
    >
      <canvas
        ref={canvasRef}
        style={{ touchAction: 'none' }}
        className={`tubes-bg-canvas ${isLoaded ? 'is-loaded' : ''}`}
      />

      {/* Foreground Content Layer */}
      <div className="tubes-bg-foreground">
        {children}
      </div>
    </div>
  )
}

export default TubesBackground
