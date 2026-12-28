import { ClipboardPaste, Search, ListChecks } from "lucide-react";

const steps = [
  {
    icon: ClipboardPaste,
    title: "Paste identifiers",
    description:
      "Enter one CIN or LLPIN per line. You can also load an example to get started.",
  },
  {
    icon: Search,
    title: "Click Check",
    description:
      "The checker validates each identifier and decodes the available information.",
  },
  {
    icon: ListChecks,
    title: "Review results",
    description:
      "Review decoded details, identify invalid entries and use the error messages to correct them.",
  },
];

export default function HowToUse() {
  return (
    <section id="how-to-use" aria-labelledby="how-heading" className="mt-12">
      <div className="mb-6 text-center">
        <h2
          id="how-heading"
          className="text-2xl font-bold tracking-tight text-heading"
        >
          How to Use
        </h2>

        <p className="section-description">
          Check your identifiers in three simple steps.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map(({ icon: Icon, title, description }, index) => (
          <article key={title} className="card p-6">
            <div className="mb-5 flex items-center justify-between">
              <div
                className="flex size-11 items-center justify-center rounded-xl
    bg-teal-50 text-primary
    dark:bg-teal-950 dark:text-teal-300"
              >
                <Icon size={23} aria-hidden="true" />
              </div>

              <span
                aria-hidden="true"
                className="text-2xl font-bold text-slate-200 dark:text-slate-400"
              >
                0{index + 1}
              </span>
            </div>

            <h3 className="font-semibold text-heading">{title}</h3>

            <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
