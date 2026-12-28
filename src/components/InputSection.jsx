import {
  Search,
  Eraser,
  FileText,
  ShieldCheck,
  CircleAlert,
} from "lucide-react";

export default function InputSection({
  input,
  inputError,
  inputRef,
  onInputChange,
  onCheck,
  onClear,
  onLoadExample,
}) {
  return (
    <section
      id="checker"
      aria-labelledby="input-heading"
      className="card p-5 sm:p-7"
    >
      <form onSubmit={onCheck}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="input-heading" className="section-title">
              Enter CINs or LLPINs
            </h2>

            <p id="input-instructions" className="section-description">
              Paste one identifier per line. You can mix CINs and LLPINs.
            </p>
          </div>

          <button
            type="button"
            onClick={onLoadExample}
            className="inline-flex min-h-10 items-center gap-2
              rounded-lg bg-teal-50 px-3.5 py-2 text-sm
              font-semibold text-primary hover:bg-teal-100
              dark:bg-teal-950 dark:text-teal-300
              dark:hover:bg-teal-900"
          >
            <FileText size={17} aria-hidden="true" />
            Load Example
          </button>
        </div>

        <label htmlFor="identifiers" className="sr-only">
          CIN and LLPIN identifiers
        </label>

        <textarea
          id="identifiers"
          ref={inputRef}
          value={input}
          onChange={onInputChange}
          rows={6}
          spellCheck={false}
          autoComplete="off"
          autoCapitalize="off"
          aria-invalid={Boolean(inputError)}
          aria-describedby={
            inputError
              ? "input-instructions input-help input-error"
              : "input-instructions input-help"
          }
          placeholder={"L17110MH1973PLC019786\nAAA-1234"}
          className={`block min-h-44 w-full resize-y rounded-xl
            border bg-slate-50/70 p-4 font-mono text-base
            leading-7 text-slate-800 outline-none
            placeholder:text-slate-400 focus:bg-white focus:ring-3
            dark:bg-slate-900 dark:text-slate-100
            dark:placeholder:text-slate-500 dark:focus:bg-slate-900
            ${
              inputError
                ? `border-red-400 focus:ring-red-100
                   dark:border-red-400 dark:focus:ring-red-900/50`
                : `border-slate-300 focus:border-primary focus:ring-teal-100
                   dark:border-slate-600 dark:focus:border-teal-400
                   dark:focus:ring-teal-900/50`
            }`}
        />

        {inputError && (
          <p
            id="input-error"
            role="alert"
            className="mt-2 flex items-start gap-2 text-sm
              text-red-700 dark:text-red-300"
          >
            <CircleAlert
              size={16}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />

            {inputError}
          </p>
        )}

        <div
          className="mt-4 flex flex-col-reverse gap-4
            sm:flex-row sm:items-center sm:justify-between"
        >
          <p
            id="input-help"
            className="flex items-center gap-2 text-xs
              text-slate-500 dark:text-slate-400 sm:text-sm"
          >
            <ShieldCheck
              size={17}
              className="shrink-0 text-primary"
              aria-hidden="true"
            />
            Processed locally in your browser.
          </p>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClear}
              disabled={!input && !inputError}
              className="btn btn-secondary flex-1 sm:flex-none"
            >
              <Eraser size={17} aria-hidden="true" />
              Clear
            </button>

            <button
              type="submit"
              className="btn btn-primary flex-1 sm:min-w-36 sm:flex-none"
            >
              <Search size={18} aria-hidden="true" />
              Check
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
