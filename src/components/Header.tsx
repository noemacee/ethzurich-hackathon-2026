'use client'

import { useState } from 'react'
import Link from 'next/link'

const navLinks = [
  { label: 'Jury', hash: '#Jury' },
  { label: 'FAQ', hash: '#FAQ' },
  { label: 'Contact', hash: '#Contact' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="header">
      <div className="header__content">
        {/* Hamburger Menu */}
        <div className="header__hamburger-wrapper">
          {!isMenuOpen ? (
            <>
              {/* Desktop burger - 85x26 native size */}
              <img
                src="/burger-menu.svg"
                alt="menu"
                className="header__hamburger header__hamburger--desktop"
                onClick={() => setIsMenuOpen(true)}
              />
              {/* Mobile burger */}
              <img
                src="/burger-menu-mobile.svg"
                alt="menu"
                className="header__hamburger header__hamburger--mobile"
                onClick={() => setIsMenuOpen(true)}
              />
            </>
          ) : (
            <>
              <img
                src="/burger-close-desktop.svg"
                alt="close menu"
                className="header__hamburger header__hamburger--desktop"
                onClick={() => setIsMenuOpen(false)}
              />
              <img
                src="/burger-close-mobile.svg"
                alt="close menu"
                className="header__hamburger header__hamburger--mobile"
                onClick={() => setIsMenuOpen(false)}
              />
            </>
          )}
        </div>

        {/* Center logo container */}
        <div className="header__logo-container" />

        {/* Social Links */}
        <div className="header__social-links">
          <a
            href="https://t.me/ethereumzurich"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/telegram-2.svg"
              width="37"
              alt="telegram"
            />
          </a>
          <a
            href="https://twitter.com/EthereumZurich"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/twitter-2-new.svg"
              width="37"
              alt="twitter"
            />
          </a>
        </div>
      </div>

      {/* Full Page Menu */}
      {isMenuOpen && (
        <div className="header__menu">
          {navLinks.map(({ label, hash }) => (
            <Link
              key={label}
              href={hash}
              className="header__menu-link"
              onClick={closeMenu}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      <style jsx global>{`
        .header {
          position: sticky;
          top: 0;
          width: 100%;
          display: flex;
          justify-content: space-around;
          align-items: center;
          flex-direction: column;
          background-color: var(--black);
          z-index: 100;
        }

        .header__content {
          display: flex;
          justify-content: space-around;
          align-items: center;
          width: 100%;
          padding: 0 1rem;
          height: 5.2rem;
        }

        /* Neon green filter for all icons in header content */
        .header__content img {
          filter: brightness(0) saturate(100%) invert(55%) sepia(95%) saturate(1000%) hue-rotate(85deg) brightness(110%);
        }

        .header__hamburger-wrapper {
          width: 199px;
        }

        .header__hamburger {
          margin: 0 16px;
          cursor: pointer;
        }

        /* Desktop burger hidden by default */
        .header__hamburger--desktop {
          display: none;
        }

        .header__hamburger--mobile {
          display: block;
        }

        @media (min-width: 750px) {
          .header__hamburger--desktop {
            display: block;
          }
          .header__hamburger--mobile {
            display: none;
          }
        }

        .header__logo-container {
          justify-content: center;
          align-items: center;
          flex-direction: column;
          gap: 0.5rem;
          display: none;
        }

        @media (min-width: 750px) {
          .header__logo-container {
            display: flex;
          }
        }

        .header__social-links {
          display: flex;
          flex-direction: row;
          justify-content: flex-end;
          align-items: center;
          gap: 1rem;
        }

        .header__social-links a {
          display: flex;
          align-items: center;
        }

        /* Full Page Menu Overlay - EXACT match to original */
        .header__menu {
          align-items: center;
          background-color: var(--black);
          display: flex;
          flex-direction: column;
          font-size: clamp(1.2rem, 5vw, 3.2rem);
          height: 100vh;
          padding: 6rem 0;
          overflow: auto;
          position: fixed;
          top: 5rem;
          left: 0;
          width: 100%;
          z-index: 100;
          gap: 1rem;
        }

        .header__menu-link {
          text-decoration: none;
          font-family: Chaney, Helvetica, sans-serif;
          color: var(--neon-green);
          text-align: center;
          white-space: nowrap;
        }

        .header__menu-link:hover {
          text-shadow:
            0 0 10px var(--neon-green),
            0 0 20px var(--neon-green),
            0 0 40px var(--neon-green);
        }
      `}</style>
    </header>
  )
}
