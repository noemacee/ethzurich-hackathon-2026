'use client'

import SectionTitle from './SectionTitle'

interface JuryMember {
  name: string
  company: string
  twitter?: string
}

const juryMembers: JuryMember[] = [
  { name: 'Alex Müller', company: 'Ethereum Foundation', twitter: 'https://twitter.com' },
  { name: 'Sarah Chen', company: 'Uniswap Labs', twitter: 'https://twitter.com' },
  { name: 'Marco Rossi', company: 'Consensys', twitter: 'https://twitter.com' },
  { name: 'Emma Weber', company: 'Aave', twitter: 'https://twitter.com' },
  { name: 'David Kim', company: 'Chainlink', twitter: 'https://twitter.com' },
  { name: 'Lisa Schmidt', company: 'Arbitrum', twitter: 'https://twitter.com' },
]

export default function Jury() {
  return (
    <section id="Jury" className="jury">
      <div className="jury__header">
        <SectionTitle title="Jury" />
      </div>

      <div className="jury__list">
        {juryMembers.map((member) => (
          <div key={member.name} className="jury__person">
            {member.twitter && (
              <a
                href={member.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="jury__person-link"
              />
            )}
            <div className="jury__person-image">
              <span className="jury__person-placeholder">?</span>
            </div>
            <div className="jury__person-name">{member.name}</div>
            <div className="jury__person-company">{member.company}</div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .jury {
          background: linear-gradient(180deg, var(--black) 0%, var(--black-lighter) 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 100%;
          padding: 0 clamp(1rem, 5vw, 5rem) 4rem;
        }

        .jury__header {
          margin-top: 100px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          max-width: 1100px;
          width: 100%;
          justify-content: center;
        }

        .jury__list {
          margin: 70px 0 0;
          justify-content: center;
          display: flex;
          max-width: 1100px;
          gap: 20px;
          flex-wrap: wrap;
        }

        .jury__person {
          width: 140px;
          min-height: 160px;
          padding-bottom: 1rem;
          position: relative;
        }

        @media (min-width: 590px) {
          .jury__person {
            width: 160px;
            min-height: 200px;
          }
        }

        .jury__person-link {
          height: 140px;
          width: 140px;
          position: absolute;
          transition: all 0.35s;
          background-repeat: no-repeat;
          background-position: center;
          z-index: 10;
          border-radius: 5px;
        }

        @media (min-width: 590px) {
          .jury__person-link {
            height: 160px;
            width: 160px;
          }
        }

        .jury__person-link:hover {
          background-image: url("/twitter-2-new.svg");
          background-size: 3rem;
          background-color: rgba(0, 255, 0, 0.8);
          cursor: pointer;
        }

        .jury__person-image {
          width: 140px;
          height: 140px;
          margin-bottom: 10px;
          border-radius: 5px;
          border: 2px solid var(--neon-green);
          background: var(--black-lighter);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(0, 255, 0, 0.2);
        }

        @media (min-width: 590px) {
          .jury__person-image {
            width: 160px;
            height: 160px;
            margin-bottom: 17px;
          }
        }

        .jury__person-placeholder {
          font-family: var(--font-chaney);
          font-size: 3rem;
          color: var(--neon-green);
          opacity: 0.5;
        }

        .jury__person-name {
          text-align: center;
          color: var(--neon-green);
          font-size: 15px;
          line-height: 18px;
          font-family: var(--font-formular);
        }

        @media (min-width: 590px) {
          .jury__person-name {
            font-size: 18px;
            line-height: 22px;
          }
        }

        .jury__person-company {
          color: var(--neon-green);
          text-align: center;
          text-transform: uppercase;
          margin-top: 5px;
          font-size: 10px;
          line-height: 14px;
          opacity: 0.7;
        }

        @media (min-width: 590px) {
          .jury__person-company {
            font-size: 12px;
            line-height: 16px;
          }
        }
      `}</style>
    </section>
  )
}
