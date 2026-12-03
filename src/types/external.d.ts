declare module 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js' {
  export interface TubesOptions {
    tubes: {
      colors: string[]
      lights: {
        intensity: number
        colors: string[]
      }
    }
  }

  export interface TubesInstance {
    tubes: {
      setColors: (colors: string[]) => void
      setLightsColors: (colors: string[]) => void
    }
    dispose?: () => void
  }

  const TubesCursor: (
    canvas: HTMLCanvasElement,
    options: TubesOptions
  ) => TubesInstance

  export default TubesCursor
}
