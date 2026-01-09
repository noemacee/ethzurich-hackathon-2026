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
              <img
                src="/burger-menu.svg"
                alt="menu"
                className="header__hamburger header__hamburger--desktop"
                onClick={() => setIsMenuOpen(true)}
              />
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
    </header>
  )
}
