import { Toaster } from "react-hot-toast";

import Header from "./components/Header";
import InputSection from "./components/InputSection";
import ResultSummary from "./components/ResultSummary";
import ResultsTable from "./components/ResultsTable";
import HowToUse from "./components/HowToUse";
import AboutChecker from "./components/AboutChecker";
import Footer from "./components/Footer";

import { useChecker } from "./hooks/useChecker";

export default function App() {
  const {
    input,
    batch,
    inputError,
    inputRef,
    handleInputChange,
    handleCheck,
    handleClear,
    handleLoadExample,
  } = useChecker();

  return (
    <div className="flex min-h-screen flex-col">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,

          style: {
            background: "var(--surface)",
            color: "var(--color-heading)",
            border: "1px solid var(--surface-border)",
            borderRadius: "12px",
            fontSize: "14px",
            padding: "12px 16px",
          },

          success: {
            iconTheme: {
              primary: "#16A34A",
              secondary: "#FFFFFF",
            },
          },

          error: {
            iconTheme: {
              primary: "#DC2626",
              secondary: "#FFFFFF",
            },
          },
        }}
      />

      <Header />

      <main className="page-container flex-1">
        <section className="mx-auto max-w-3xl py-10 text-center sm:py-12">
          <h1
            className="text-3xl font-bold tracking-tight
            text-heading sm:text-4xl lg:text-5xl"
          >
            CIN &amp; LLPIN <span className="text-primary">Checker</span>
          </h1>

          <p
            className="mx-auto mt-4 max-w-2xl text-base
            leading-7 text-muted sm:text-lg"
          >
            Validate multiple Indian company and LLP identifiers and understand
            the information they contain.
          </p>

          <p className="mt-2 text-sm text-muted">
            Format validation only. Registration status is not verified.
          </p>
        </section>

        <InputSection
          input={input}
          inputError={inputError}
          inputRef={inputRef}
          onInputChange={handleInputChange}
          onCheck={handleCheck}
          onClear={handleClear}
          onLoadExample={handleLoadExample}
        />

        <div role="status" aria-live="polite" className="sr-only">
          {batch &&
            `${batch.summary.total} checked.
             ${batch.summary.valid} valid.
             ${batch.summary.invalid} invalid.
             ${batch.summary.warnings} warnings.`}
        </div>

        {batch && (
          <section aria-labelledby="results-heading" className="mt-8 space-y-5">
            <h2
              id="results-heading"
              className="text-2xl font-bold tracking-tight text-heading"
            >
              Validation Results
            </h2>

            <ResultSummary summary={batch.summary} />

            <ResultsTable results={batch.results} />
          </section>
        )}

        <HowToUse />

        <AboutChecker />
      </main>

      <Footer />
    </div>
  );
}
