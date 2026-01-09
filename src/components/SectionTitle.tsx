'use client'

interface SectionTitleProps {
  title: string
  className?: string
}

export default function SectionTitle({ title, className = '' }: SectionTitleProps) {
  return (
    <h2 className={`section-title ${className}`}>
      {title}
      <style jsx>{`
        .section-title {
          font-size: clamp(1.2rem, 6.5vw, 3.75rem);
          text-align: center;
          width: 100%;
          font-family: var(--font-chaney);
          color: var(--neon-green);
          letter-spacing: 0.05em;
          margin: 0;
          text-transform: uppercase;
        }
      `}</style>
    </h2>
  )
}
