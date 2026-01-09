'use client'

export default function Hero() {
  return (
    <section className="hero">
      {/* Video Background */}
      <div className="hero__video-container">
        <video
          className="hero__video"
          src="/ethzurich-reel.mp4"
          poster="/hero-bg-desktop.png"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hero__video-overlay" />
      </div>

      {/* Logo overlay */}
      <img
        className="hero__logo"
        src="/header-bg-text.png"
        alt="Ethereum Zurich"
      />

      {/* Event Date Marquee */}
      <div className="hero__event-date">
        {/* Desktop marquee */}
        <div className="hero__marquee-block">
          <div className="hero__marquee-inner">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="hero__marquee-item">
                Hackathon &nbsp;&nbsp; April 10-12 &nbsp; 2026 &nbsp;&nbsp;
              </span>
            ))}
          </div>
        </div>

        {/* Mobile static text */}
        <div className="hero__event-date-mobile">
          Hackathon<br />
          April 10-12 &nbsp; 2026
        </div>
      </div>

      <style jsx>{`
        .hero {
          display: flex;
          flex-direction: column;
          width: 100%;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          color: var(--neon-green);
          position: relative;
        }

        .hero__video-container {
          position: relative;
          width: 100%;
          height: calc(100vh - 183px);
          min-height: 400px;
        }

        .hero__video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero__video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            180deg,
            rgba(0, 0, 0, 0.7) 0%,
            rgba(0, 20, 0, 0.8) 50%,
            rgba(0, 0, 0, 0.9) 100%
          );
          mix-blend-mode: multiply;
        }

        .hero__logo {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          max-height: 50%;
          max-width: 85%;
          object-fit: contain;
          z-index: 2;
          filter: brightness(0) invert(1) sepia(1) saturate(10000%) hue-rotate(85deg);
          opacity: 0.95;
        }

        .hero__event-date {
          width: 100%;
          background-color: var(--neon-green);
          font-family: var(--font-chaney);
          height: 5.2rem;
          color: var(--black);
          display: flex;
          align-items: center;
          z-index: 10;
          position: relative;
          overflow: hidden;
        }

        .hero__marquee-block {
          display: none;
          width: 100%;
          height: 100%;
          overflow: hidden;
          position: relative;
          align-items: center;
        }

        .hero__marquee-inner {
          display: flex;
          animation: marquee-right 20s linear infinite;
          white-space: nowrap;
        }

        .hero__marquee-item {
          font-family: var(--font-chaney);
          font-size: 30px;
          color: var(--black);
          padding: 0 20px;
          flex-shrink: 0;
        }

        .hero__event-date-mobile {
          text-align: center;
          width: 100%;
          font-family: var(--font-chaney);
          font-size: 16px;
          line-height: 1.4;
        }

        @media (min-width: 600px) {
          .hero__marquee-block {
            display: flex;
          }

          .hero__event-date-mobile {
            display: none;
          }
        }

        @media (min-width: 1120px) {
          .hero__event-date {
            height: 100px;
          }

          .hero__marquee-item {
            font-size: 36px;
          }
        }
      `}</style>
    </section>
  )
}
