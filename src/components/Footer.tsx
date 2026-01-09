'use client'

import Image from 'next/image'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="Contact" className="footer">
      <a href="#" className="footer__logo-link">
        <Image
          src="/ethzurich-title.svg"
          alt="Ethereum Zurich Hackathon"
          width={400}
          height={80}
          className="footer__logo"
        />
      </a>

      <div className="footer__main-content">
        <div className="footer__block">
          <div className="footer__block-title">Get in Touch</div>
          <div className="footer__emails">
            <a href="mailto:hackathon@ethereumzuri.ch" className="footer__email-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m2 7 10 7 10-7" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer__block">
          <div className="footer__block-title">Connect</div>
          <div className="footer__social-links">
            <a href="https://t.me/ethereumzurich" target="_blank" rel="noopener noreferrer">
              <Image
                src="/telegram-2.svg"
                alt="Telegram"
                width={30}
                height={30}
                className="footer__social-icon"
              />
            </a>
            <a href="https://twitter.com/ethereumzurich" target="_blank" rel="noopener noreferrer">
              <Image
                src="/twitter-2-new.svg"
                alt="Twitter"
                width={30}
                height={30}
                className="footer__social-icon"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="footer__last-line">
        <span className="footer__copyright">
          @Ethereum Switzerland Association {currentYear} - All rights Reserved
        </span>
      </div>

      <style jsx>{`
        .footer {
          width: 100%;
          display: flex;
          justify-content: center;
          position: relative;
          gap: 4rem;
          flex-direction: column;
          align-items: center;
          background: linear-gradient(180deg, var(--black-lighter) 0%, var(--black) 100%);
          padding: 3rem clamp(1rem, 5vw, 5rem) 2rem;
          border-top: 1px solid var(--neon-green);
        }

        .footer__logo-link {
          display: block;
        }

        .footer :global(.footer__logo) {
          width: 100%;
          max-width: 400px;
          height: auto;
          filter: brightness(0) saturate(100%) invert(55%) sepia(95%) saturate(1000%) hue-rotate(85deg) brightness(110%);
        }

        .footer__main-content {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 5rem;
        }

        .footer__block {
          text-align: center;
        }

        .footer__block-title {
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          color: var(--neon-green);
          letter-spacing: 0.1em;
        }

        .footer__emails {
          display: flex;
          justify-content: center;
        }

        .footer__email-link {
          color: var(--neon-green);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }

        .footer__email-link:hover {
          transform: scale(1.1);
          filter: drop-shadow(0 0 10px var(--neon-green));
        }

        .footer__social-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
        }

        .footer__social-links a {
          transition: all 0.2s;
        }

        .footer__social-links a:hover {
          transform: scale(1.1);
          filter: drop-shadow(0 0 10px var(--neon-green));
        }

        .footer :global(.footer__social-icon) {
          filter: brightness(0) saturate(100%) invert(55%) sepia(95%) saturate(1000%) hue-rotate(85deg) brightness(110%);
        }

        .footer__last-line {
          display: flex;
          justify-content: center;
          width: 100%;
          opacity: 0.6;
        }

        .footer__copyright {
          font-size: 0.85rem;
          text-align: center;
          color: var(--neon-green);
        }
      `}</style>
    </footer>
  )
}
