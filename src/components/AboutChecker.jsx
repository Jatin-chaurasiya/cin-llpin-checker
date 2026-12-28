import {
  Building2,
  UsersRound,
  Info,
} from 'lucide-react'

export default function AboutChecker() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="card mt-10 p-6 sm:p-8"
    >
      <h2 id="about-heading" className="section-title">
        About the Checker
      </h2>

      <p className="section-description">
        Understand Indian company and LLP identifiers and the
        information they contain.
      </p>

      <div className="mt-6 grid gap-7 md:grid-cols-2">
        <article>
          <div className="mb-3 flex items-center gap-2">
            <Building2
              size={21}
              className="text-primary"
              aria-hidden="true"
            />

            <h3 className="font-semibold text-heading">
              What is a CIN?
            </h3>
          </div>

          <p className="text-sm leading-6 text-muted">
            A Corporate Identity Number (CIN) is a 21-character
            alphanumeric identifier assigned to companies registered
            in India. It contains information about listing status,
            industry, state, incorporation year, company type and
            registration number.
          </p>

          <code
            className="mt-3 inline-block break-all rounded-lg
              bg-slate-100 px-3 py-2 text-sm text-slate-700
              dark:bg-slate-900 dark:text-teal-300"
          >
            L17110MH1973PLC019786
          </code>
        </article>

        <article>
          <div className="mb-3 flex items-center gap-2">
            <UsersRound
              size={21}
              className="text-primary"
              aria-hidden="true"
            />

            <h3 className="font-semibold text-heading">
              What is an LLPIN?
            </h3>
          </div>

          <p className="text-sm leading-6 text-muted">
            A Limited Liability Partnership Identification Number
            (LLPIN) identifies an LLP. Its format consists of three
            letters, a hyphen and four digits. State, incorporation
            year and listing status cannot be decoded from the
            identifier alone.
          </p>

          <code
            className="mt-3 inline-block break-all rounded-lg
              bg-slate-100 px-3 py-2 text-sm text-slate-700
              dark:bg-slate-900 dark:text-teal-300"
          >
            AAA-1234
          </code>
        </article>
      </div>

      <div
        className="theme-surface mt-7 flex items-start gap-3
          rounded-xl border border-blue-100 bg-blue-50 p-4
          dark:border-blue-900 dark:bg-blue-950/50"
      >
        <Info
          size={20}
          className="mt-0.5 shrink-0 text-blue-700 dark:text-blue-300"
          aria-hidden="true"
        />

        <div>
          <h3
            className="text-sm font-semibold
              text-blue-900 dark:text-blue-200"
          >
            Validation limitations
          </h3>

          <p
            className="mt-1 text-sm leading-6
              text-blue-800 dark:text-blue-300"
          >
            This tool checks identifier structure and recognized
            codes using local rules. A valid result does not confirm
            that the company or LLP exists, is active or is currently
            registered with the Ministry of Corporate Affairs (MCA).
          </p>
        </div>
      </div>
    </section>
  )
}