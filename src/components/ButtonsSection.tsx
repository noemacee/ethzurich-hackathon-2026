'use client'

import BigButton from './BigButton'

export default function ButtonsSection() {
  return (
    <section className="buttons-section">
      <div className="buttons-section__container">
        <div className="buttons-section__button-wrapper">
          <BigButton disabled>
            <span className="buttons-section__button-text">
              Register Now
              <span className="buttons-section__coming-soon">Coming Soon</span>
            </span>
          </BigButton>
        </div>
        <div className="buttons-section__button-wrapper">
          <BigButton href="#">
            Sponsor
          </BigButton>
        </div>
      </div>

      <style jsx>{`
        .buttons-section {
          width: 100%;
          background-color: var(--black);
          padding: 4rem clamp(1rem, 5vw, 5rem);
        }

        .buttons-section__container {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .buttons-section__container {
            flex-direction: row;
            gap: 2rem;
          }
        }

        .buttons-section__button-wrapper {
          flex: 1;
        }

        .buttons-section__button-text {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.25rem;
        }

        .buttons-section__coming-soon {
          font-size: 0.7em;
          opacity: 0.7;
          text-transform: lowercase;
        }
      `}</style>
    </section>
  )
}
