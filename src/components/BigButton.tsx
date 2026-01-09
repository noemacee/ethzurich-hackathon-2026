'use client'

import { ReactNode } from 'react'

interface BigButtonProps {
  children: ReactNode
  href?: string
  target?: string
  disabled?: boolean
  onClick?: () => void
}

export default function BigButton({
  children,
  href,
  target = '_blank',
  disabled = false,
  onClick
}: BigButtonProps) {
  const buttonContent = (
    <button
      className={`big-button ${disabled ? 'big-button--disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
      <style jsx>{`
        .big-button {
          position: relative;
          border-radius: 50em;
          display: inline-flex;
          border: 4px solid var(--neon-green);
          background: transparent;
          z-index: 2;
          cursor: pointer;
          justify-content: center;
          align-items: center;
          text-transform: uppercase;
          color: var(--neon-green);
          text-align: center;
          width: 100%;
          height: clamp(70px, 14vw, 140px);
          font-size: clamp(0.9rem, 3vw, 32px);
          font-family: var(--font-formular);
          font-weight: 500;
          transition: all 0.3s ease;
          box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
        }

        .big-button:hover:not(.big-button--disabled) {
          background: var(--neon-green);
          color: var(--black);
          box-shadow:
            0 0 20px rgba(0, 255, 0, 0.5),
            0 0 40px rgba(0, 255, 0, 0.3),
            inset 0 0 20px rgba(0, 255, 0, 0.2);
        }

        .big-button--disabled {
          border-color: var(--gray);
          color: var(--gray);
          cursor: not-allowed;
          box-shadow: none;
          opacity: 0.6;
        }
      `}</style>
    </button>
  )

  if (href && !disabled) {
    return (
      <a
        href={href}
        target={target}
        className="big-button-link"
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      >
        {buttonContent}
        <style jsx>{`
          .big-button-link {
            width: 100%;
            text-decoration: none;
          }
        `}</style>
      </a>
    )
  }

  return buttonContent
}
