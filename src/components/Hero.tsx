export default function Hero() {
  return (
    <section className="hero">
      {/* Video Background */}
      <div className="hero__video-container">
        <video
          className="hero__video"
          src="/ethzurich-reel.mp4"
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
            <span className="hero__marquee-item">Hackathon &nbsp;&nbsp; April 10-12 &nbsp; 2026 &nbsp;&nbsp;</span>
            <span className="hero__marquee-item">Hackathon &nbsp;&nbsp; April 10-12 &nbsp; 2026 &nbsp;&nbsp;</span>
            <span className="hero__marquee-item">Hackathon &nbsp;&nbsp; April 10-12 &nbsp; 2026 &nbsp;&nbsp;</span>
            <span className="hero__marquee-item">Hackathon &nbsp;&nbsp; April 10-12 &nbsp; 2026 &nbsp;&nbsp;</span>
            <span className="hero__marquee-item">Hackathon &nbsp;&nbsp; April 10-12 &nbsp; 2026 &nbsp;&nbsp;</span>
            <span className="hero__marquee-item">Hackathon &nbsp;&nbsp; April 10-12 &nbsp; 2026 &nbsp;&nbsp;</span>
          </div>
        </div>

        {/* Mobile static text */}
        <div className="hero__event-date-mobile">
          Hackathon<br />
          April 10-12 &nbsp; 2026
        </div>
      </div>
    </section>
  )
}
