'use client'

import { useState } from 'react'
import SectionTitle from './SectionTitle'

interface FAQItem {
  number: number
  title: string
  content: React.ReactNode
}

const faqItems: FAQItem[] = [
  {
    number: 1,
    title: 'What is the Hackathon?',
    content: (
      <>
        <p>The Ethereum Zurich Hackathon 2026 is an intensive 48-hour event where developers, designers, and blockchain enthusiasts come together to build innovative projects on Ethereum and related technologies.</p>
        <p>Whether you&apos;re a seasoned blockchain developer or just getting started, this hackathon offers an opportunity to learn, collaborate, and create something amazing.</p>
      </>
    )
  },
  {
    number: 2,
    title: 'Location & Schedule',
    content: (
      <>
        <p><strong>University of Zurich</strong><br />
          Rämistrasse 71<br />
          8006 Zürich<br />
          Switzerland</p>
        <p><strong>Schedule:</strong></p>
        <ul>
          <li>April 10: Check-in & Opening Ceremony</li>
          <li>April 10-12: Hacking Time</li>
          <li>April 12: Presentations & Awards</li>
        </ul>
        <p>The venue is easily accessible by public transportation. Food and drinks will be provided throughout the event.</p>
      </>
    )
  },
  {
    number: 3,
    title: 'Prizes & Tracks',
    content: (
      <>
        <p>Compete for prizes across multiple tracks:</p>
        <ul>
          <li><strong>DeFi Innovation</strong> - Build the next generation of decentralized finance</li>
          <li><strong>Public Goods</strong> - Create tools that benefit the Ethereum ecosystem</li>
          <li><strong>Layer 2 & Scaling</strong> - Solutions for Ethereum scalability</li>
          <li><strong>Best Overall</strong> - The most impressive project overall</li>
        </ul>
        <p>Total prize pool and specific amounts will be announced soon!</p>
      </>
    )
  }
]

export default function FAQ() {
  const [openBlocks, setOpenBlocks] = useState<string[]>([])

  const toggleBlock = (title: string) => {
    setOpenBlocks(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title)
        : [...prev, title]
    )
  }

  const isOpen = (title: string) => openBlocks.includes(title)

  return (
    <section id="FAQ" className="faq">
      <div className="faq__wrap-title">
        <SectionTitle title="FAQ" />
      </div>

      <div className="faq__blocks">
        {faqItems.map((item) => (
          <div key={item.title} className="faq__block">
            <button
              className="faq__block-button"
              onClick={() => toggleBlock(item.title)}
            >
              <div className="faq__block-number">{item.number}</div>
              <div className="faq__block-title">{item.title}</div>
            </button>
            <div
              className={`faq__block-content ${isOpen(item.title) ? 'faq__block-content--open' : ''}`}
            >
              <div className="faq__block-content-text">
                {item.content}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .faq {
          background-color: var(--black-lighter);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 100%;
          padding: 6rem clamp(1rem, 5vw, 5rem) 6rem;
        }

        .faq__wrap-title {
          max-width: 1100px;
          width: 100%;
          margin-bottom: 2rem;
        }

        .faq__blocks {
          max-width: 1100px;
          width: 100%;
        }

        .faq__block {
          margin-bottom: 1.5rem;
        }

        .faq__block-button {
          position: relative;
          border-radius: 50em;
          display: flex;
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
          transition: all 0.3s ease;
          box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
        }

        .faq__block-button:hover {
          background: var(--neon-green);
          color: var(--black);
          box-shadow:
            0 0 20px rgba(0, 255, 0, 0.5),
            0 0 40px rgba(0, 255, 0, 0.3);
        }

        .faq__block-number {
          font-size: clamp(1.5rem, 4vw, 3rem);
          font-family: var(--font-chaney);
          position: absolute;
          left: clamp(1rem, 5vw, 4rem);
        }

        .faq__block-title {
          padding: 0 70px;
          text-align: center;
        }

        .faq__block-content {
          background: var(--black);
          border: 2px solid var(--neon-green);
          border-top: none;
          padding: 0 25px;
          margin-top: -40px;
          border-bottom-right-radius: 40px;
          border-bottom-left-radius: 40px;
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transition: all 0.3s ease;
        }

        .faq__block-content--open {
          padding: 60px 25px 40px;
          max-height: 1000px;
          opacity: 1;
          margin-bottom: 10px;
        }

        @media (min-width: 750px) {
          .faq__block-content--open {
            padding: 80px 50px 50px;
          }
        }

        .faq__block-content-text {
          font-size: 16px;
          line-height: 1.6;
          color: var(--neon-green);
        }

        @media (min-width: 750px) {
          .faq__block-content-text {
            font-size: 18px;
          }
        }

        .faq__block-content-text :global(p) {
          margin-bottom: 1rem;
        }

        .faq__block-content-text :global(ul) {
          margin: 1rem 0;
          padding-left: 1.5rem;
        }

        .faq__block-content-text :global(li) {
          margin-bottom: 0.5rem;
        }

        .faq__block-content-text :global(strong) {
          color: var(--white);
        }
      `}</style>
    </section>
  )
}
