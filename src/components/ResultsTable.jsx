import { Fragment, useMemo, useRef, useState } from "react";

import {
  CircleCheck,
  CircleX,
  TriangleAlert,
  ChevronLeft,
  ChevronRight,
  Copy,
  SearchX,
  Files,
  Info,
} from "lucide-react";

import toast from "react-hot-toast";
import { formatIssue } from "../utils/formatIssue";

const PAGE_SIZE = 25;

const FILTERS = [
  { key: "all", label: "All" },
  { key: "valid", label: "Valid" },
  { key: "invalid", label: "Invalid" },
];

async function copyIdentifier(identifier) {
  try {
    await navigator.clipboard.writeText(identifier);

    toast.success("Identifier copied to clipboard.", {
      id: "copy-identifier",
    });
  } catch {
    toast.error("Unable to copy. Please copy the identifier manually.", {
      id: "copy-identifier",
    });
  }
}

const metadataFields = [
  { key: "entityType", label: "Entity" },
  { key: "listingStatus", label: "Listing" },
  { key: "state", label: "State" },
  { key: "incorporationYear", label: "Year" },
  { key: "companyType", label: "Company Type" },
];

function StatusBadge({ isValid }) {
  const Icon = isValid ? CircleCheck : CircleX;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full
        px-2.5 py-1 text-xs font-semibold ${
          isValid
            ? "bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300"
            : "bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-300"
        }`}
    >
      <Icon size={14} aria-hidden="true" />

      {isValid ? "Valid" : "Invalid"}
    </span>
  );
}

function Identifier({ result }) {
  const { normalizedInput, identifierType, lineNumber, duplicateOf } = result;

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-1.5">
        <p
          className="min-w-0 break-all font-mono
            text-sm font-semibold text-heading"
        >
          {normalizedInput}
        </p>

        <button
          type="button"
          onClick={() => copyIdentifier(normalizedInput)}
          aria-label={`Copy identifier from line ${lineNumber}`}
          title="Copy identifier"
          className="inline-flex size-8 shrink-0 items-center
            justify-center rounded-md text-slate-400
            transition-colors hover:bg-teal-50 hover:text-primary dark:text-slate-400 dark:hover:bg-teal-950 dark:hover:text-teal-300"
        >
          <Copy size={15} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Line {lineNumber} ·{" "}
          {identifierType === "UNKNOWN" ? "Unknown" : identifierType}
        </span>

        {duplicateOf != null && (
          <span
            className="inline-flex items-center gap-1 rounded-md
              bg-slate-100 px-2 py-0.5 text-xs font-medium
              text-slate-600 dark:bg-slate-700 dark:text-slate-200"
          >
            <Files size={12} aria-hidden="true" />
            Duplicate of line {duplicateOf}
          </span>
        )}
      </div>
    </div>
  );
}

function ResultIssues({ result }) {
  const { errors, warnings } = result;

  if (!errors.length && !warnings.length) {
    return null;
  }

  return (
    <div className="space-y-1.5">
      {errors.map((error, index) => (
        <div
          key={`${error.code}-${index}`}
          className="flex items-start gap-2 rounded-lg
            border border-red-100 bg-red-50
            px-3 py-2 text-sm leading-5 text-red-800 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300"
        >
          <CircleX size={16} className="mt-0.5 shrink-0" aria-hidden="true" />

          <p className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">
            <span className="font-semibold">Error: </span>
            {formatIssue(error)}
          </p>
        </div>
      ))}

      {warnings.map((warning, index) => (
        <div
          key={`${warning.code}-${index}`}
          className="flex items-start gap-2 rounded-lg
            border border-amber-100 bg-amber-50
            px-3 py-2 text-sm leading-5 text-amber-800 dark:border-amber-900 dark:bg-amber-950/60 dark:text-amber-300"
        >
          <TriangleAlert
            size={16}
            className="mt-0.5 shrink-0"
            aria-hidden="true"
          />

          <p className="min-w-0 whitespace-pre-wrap [overflow-wrap:anywhere]">
            <span className="font-semibold">Warning: </span>
            {formatIssue(warning)}
          </p>
        </div>
      ))}
    </div>
  );
}

function DesktopResults({ results }) {
  return (
    <div className="hidden lg:block">
      <table className="w-full min-w-[960px] table-fixed text-left text-sm">
        <caption className="sr-only">CIN and LLPIN validation results</caption>

        <colgroup>
          <col className="w-[28%]" />
          <col className="w-[11%]" />
          <col className="w-[10%]" />
          <col className="w-[11%]" />
          <col className="w-[14%]" />
          <col className="w-[8%]" />
          <col className="w-[18%]" />
        </colgroup>

        <thead
          className="sticky top-0 z-10 border-y border-slate-200 dark:border-slate-700
            bg-slate-50 text-heading shadow-sm dark:bg-slate-900 dark:shadow-none"
        >
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold">
              Identifier
            </th>

            <th scope="col" className="px-4 py-4 font-semibold">
              Status
            </th>

            {metadataFields.map(({ key, label }) => (
              <th key={key} scope="col" className="px-4 py-4 font-semibold">
                {label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {results.map((result) => {
            const hasIssues =
              result.errors.length > 0 || result.warnings.length > 0;

            return (
              <Fragment key={result.lineNumber}>
                <tr
                  className={`align-middle hover:bg-slate-50/70 dark:hover:bg-slate-700/50 ${
                    hasIssues
                      ? ""
                      : "border-b border-slate-100 dark:border-slate-700"
                  }`}
                >
                  <td className="px-5 py-2.5">
                    <Identifier result={result} />
                  </td>

                  <td className="px-4 py-3">
                    <StatusBadge isValid={result.isValid} />
                  </td>

                  {metadataFields.map(({ key }) => (
                    <td
                      key={key}
                      className="whitespace-normal px-4 py-3
                        align-middle text-sm leading-5
                        text-slate-600 dark:text-slate-300 [overflow-wrap:anywhere]"
                    >
                      {result[key] ?? (
                        <span
                          className="text-slate-400"
                          title={
                            result.isValid && result.identifierType === "LLPIN"
                              ? "This information is not encoded in an LLPIN."
                              : "Information unavailable for this identifier."
                          }
                        >
                          —
                        </span>
                      )}
                    </td>
                  ))}
                </tr>

                {hasIssues && (
                  <tr className="border-b border-slate-100 dark:border-slate-700">
                    <td
                      colSpan={metadataFields.length + 2}
                      className="px-5 pb-3"
                    >
                      <ResultIssues result={result} />
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function MobileResults({ results }) {
  return (
    <div
      className="divide-y divide-slate-200 dark:divide-slate-700
        border-t border-slate-200 dark:border-slate-700 lg:hidden"
    >
      {results.map((result) => (
        <article key={result.lineNumber} className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <Identifier result={result} />

            <StatusBadge isValid={result.isValid} />
          </div>

          {result.isValid && (
            <>
              <dl className="grid grid-cols-2 gap-3">
                {metadataFields
                  .filter(
                    ({ key }) =>
                      result.identifierType !== "LLPIN" || result[key] != null,
                  )
                  .map(({ key, label }) => (
                    <div key={key}>
                      <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {label}
                      </dt>

                      <dd className="mt-1 text-sm font-medium text-heading">
                        {result[key] ?? "—"}
                      </dd>
                    </div>
                  ))}
              </dl>

              {result.identifierType === "LLPIN" && (
                <p
                  className="flex items-start gap-2 rounded-lg
                    bg-slate-50 dark:bg-slate-900 p-3 text-xs leading-5 text-slate-600 dark:text-slate-300"
                >
                  <Info
                    size={15}
                    className="mt-0.5 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  LLPINs do not encode listing status, state, incorporation year
                  or company type.
                </p>
              )}
            </>
          )}

          <ResultIssues result={result} />
        </article>
      ))}
    </div>
  );
}

export default function ResultsTable({ results }) {
  const [page, setPage] = useState(1);
  const [activeFilter, setActiveFilter] = useState("all");

  const resultsRef = useRef(null);

  // Build presentation metadata without mutating core results.
  const { rows, counts, hasLLPIN } = useMemo(() => {
    const firstOccurrences = new Map();

    let valid = 0;

    const rows = results.map((result) => {
      const identifier = result.normalizedInput;
      const duplicateOf = firstOccurrences.get(identifier);

      if (duplicateOf === undefined) {
        firstOccurrences.set(identifier, result.lineNumber);
      }

      if (result.isValid) {
        valid++;
      }

      return {
        ...result,
        duplicateOf,
      };
    });

    return {
      rows,
      counts: {
        all: results.length,
        valid,
        invalid: results.length - valid,
      },
      hasLLPIN: results.some(
        (result) => result.isValid && result.identifierType === "LLPIN",
      ),
    };
  }, [results]);

  // Filter validation results.
  const filteredResults = useMemo(() => {
    switch (activeFilter) {
      case "valid":
        return rows.filter((result) => result.isValid);

      case "invalid":
        return rows.filter((result) => !result.isValid);

      default:
        return rows;
    }
  }, [rows, activeFilter]);

  // Pagination calculations.
  const totalPages = Math.ceil(filteredResults.length / PAGE_SIZE);

  const isLargeBatch = results.length > PAGE_SIZE;

  const currentPage = Math.min(page, Math.max(1, totalPages));

  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const endIndex = Math.min(startIndex + PAGE_SIZE, filteredResults.length);

  const visibleResults = filteredResults.slice(startIndex, endIndex);

  // Reset only the internal results scroll position.
  function resetResultsScroll() {
    if (resultsRef.current) {
      resultsRef.current.scrollTop = 0;
    }
  }

  function handlePageChange(nextPage) {
    if (nextPage < 1 || nextPage > totalPages || nextPage === currentPage) {
      return;
    }

    setPage(nextPage);
    resetResultsScroll();
  }

  function handleFilterChange(filter) {
    if (filter === activeFilter) return;

    setActiveFilter(filter);
    setPage(1);
    resetResultsScroll();
  }

  return (
    <div className="card overflow-hidden">
      <div className="space-y-4 p-5 sm:p-6">
        <div
          className="flex flex-col gap-4 sm:flex-row
            sm:items-center sm:justify-between"
        >
          <div>
            <h3 className="section-title">Detailed Results</h3>

            <p className="section-description">
              A dash (—) indicates unavailable information.
            </p>
          </div>

          {/* Result filters */}
          <div
            role="group"
            aria-label="Filter validation results"
            className="theme-surface flex w-fit max-w-full flex-wrap gap-1
              rounded-xl bg-slate-100 p-1 dark:bg-slate-900"
          >
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                aria-pressed={activeFilter === key}
                onClick={() => handleFilterChange(key)}
                className={`inline-flex min-h-10 items-center
                  justify-center gap-1.5 rounded-lg px-3
                  py-2 text-sm font-medium transition-colors ${
                    activeFilter === key
                      ? "bg-white text-primary shadow-sm dark:bg-slate-700 dark:text-teal-300 dark:shadow-none"
                      : "text-slate-600 hover:bg-white/70 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                  }`}
              >
                {label}

                <span
                  className={`rounded-md px-1.5 py-0.5
                    text-xs font-semibold ${
                      activeFilter === key
                        ? "bg-teal-50 text-primary dark:bg-teal-950 dark:text-teal-300"
                        : "bg-slate-200/70 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    }`}
                >
                  {counts[key].toLocaleString("en-IN")}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* LLPIN information */}
        {hasLLPIN && activeFilter !== "invalid" && (
          <div
            className="theme-surface hidden items-start gap-2 rounded-lg
              border border-teal-100 bg-teal-50/60
              px-3.5 py-3 text-sm leading-5 text-teal-800 dark:border-teal-900 dark:bg-teal-950/50 dark:text-teal-300 lg:flex"
          >
            <Info size={17} className="mt-0.5 shrink-0" aria-hidden="true" />

            <p>
              <span className="font-semibold">About LLPINs: </span>
              Listing status, state, incorporation year and company type are not
              encoded in an LLPIN and cannot be determined from the identifier
              alone.
            </p>
          </div>
        )}
      </div>

      {/* Results and empty filter state */}
      <div
        ref={resultsRef}
        role="region"
        aria-label="Validation results"
        tabIndex={isLargeBatch ? 0 : undefined}
        className={`overflow-x-auto [overflow-anchor:none]
          focus-visible:outline-2 focus-visible:-outline-offset-2
          focus-visible:outline-primary ${
            isLargeBatch
              ? "h-[clamp(320px,60svh,620px)] overflow-y-auto [scrollbar-gutter:stable]"
              : ""
          }`}
      >
        {filteredResults.length > 0 ? (
          <>
            <DesktopResults results={visibleResults} />

            <MobileResults results={visibleResults} />
          </>
        ) : (
          <div
            role="status"
            className="flex min-h-full flex-col items-center
              justify-center border-t border-slate-200 dark:border-slate-700
              px-5 py-12 text-center"
          >
            <div
              className="mb-4 flex size-14 items-center
                justify-center rounded-full bg-slate-100 dark:bg-slate-700"
            >
              <SearchX
                size={26}
                className="text-slate-400 dark:text-slate-300"
                aria-hidden="true"
              />
            </div>

            <h4 className="font-semibold text-heading">
              {activeFilter === "all"
                ? "No results available"
                : `No ${activeFilter} identifiers found`}
            </h4>

            <p className="mt-1 text-sm text-muted">
              {activeFilter === "invalid"
                ? "All checked identifiers passed validation."
                : activeFilter === "valid"
                  ? "None of the checked identifiers passed validation."
                  : "Enter a CIN or LLPIN to get started."}
            </p>

            {activeFilter !== "all" && (
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="mt-4 rounded-lg bg-teal-50 px-4
                  py-2 text-sm font-semibold text-primary
                  hover:bg-teal-100 dark:bg-teal-950 dark:text-teal-300 dark:hover:bg-teal-900"
              >
                Show all results
              </button>
            )}
          </div>
        )}
      </div>

      {/* Pagination */}
      {isLargeBatch && (
        <nav
          aria-label="Results pagination"
          className="flex min-h-18 flex-col items-center
            justify-between gap-3 border-t border-slate-200
            bg-white px-5 py-3 sm:flex-row dark:border-slate-700 dark:bg-slate-800"
        >
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="text-sm tabular-nums text-muted"
          >
            {filteredResults.length > 0 ? (
              <>
                Showing {startIndex + 1}–{endIndex} of{" "}
                {filteredResults.length.toLocaleString("en-IN")} results
              </>
            ) : (
              "0 results"
            )}
          </p>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => handlePageChange(currentPage - 1)}
              aria-label="Previous page"
              className="btn btn-secondary size-11 px-0
                disabled:opacity-40"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>

            <span
              className="min-w-28 whitespace-nowrap text-center
                text-sm font-medium tabular-nums text-heading"
            >
              {totalPages > 0
                ? `Page ${currentPage} of ${totalPages}`
                : "No pages"}
            </span>

            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              aria-label="Next page"
              className="btn btn-secondary size-11 px-0
                disabled:opacity-40"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
