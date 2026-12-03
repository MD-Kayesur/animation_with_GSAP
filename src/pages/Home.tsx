import TubesBackground from '../components/TubesBackground/TubesBackground'
import './Home.css'

export default function Home() {
  return (
    <div className="landing-page">
      <TubesBackground className="landing-hero-wrapper">
        <section className="landing-hero-inner" aria-label="Hero">
          <div className="landing-topbar">
            <div className="landing-brand">
              <span className="landing-brand-dot" />
              <span className="landing-brand-name">LUMEN TUBES</span>
            </div>
          </div>

          <div className="landing-hero-main">
            <span className="landing-badge">
              Interactive WebGL Hero • Move cursor &amp; click anywhere
            </span>

            <h1 className="landing-hero-title">
              Kinetic light trails built for modern web experiences.
            </h1>

            <p className="landing-hero-description">
              Glide across the viewport to bend luminous 3D tubes in real time,
              or click anywhere on the canvas to generate a fresh neon palette.
            </p>

            <div className="landing-cta-row">
              <span className="landing-cta-hint">
                Click background to shift colors
              </span>
            </div>
          </div>

          <div className="landing-hero-bottom">
            <span>React + Vite + GSAP Play</span>
            <span>Interactive 3D Canvas</span>
          </div>
        </section>
      </TubesBackground>
    </div>
  )
}
