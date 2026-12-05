import React from 'react';
import { SEARCH_FAQS, SEARCH_TOPIC_LABELS } from '../data/search-content';

export const DiscoverabilityContent: React.FC = () => (
  <section
    aria-labelledby="common-research-questions"
    className="mx-auto mt-12 max-w-7xl border-t border-slate-200 px-4 pt-10 sm:px-6 lg:px-8 dark:border-slate-800"
  >
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
          Research guide
        </p>
        <h2 id="common-research-questions" className="mt-2 text-2xl font-bold text-slate-950 dark:text-white">
          Clear answers about KWIN City research
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-700 dark:text-slate-300">
          Start with a direct answer, then inspect the source, date, assumptions, and limitations behind it. This page is independent research—not an official government service.
        </p>
        <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-slate-200">
          Author: <a className="underline decoration-emerald-600 underline-offset-2" href="https://github.com/aartisr">Aarti S Ravikumar</a>
        </p>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Research topics">
          {SEARCH_TOPIC_LABELS.map((label) => (
            <span key={label} className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        {SEARCH_FAQS.map(({ question, answer }) => (
          <details key={question} className="group rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <summary className="cursor-pointer list-none pr-6 text-sm font-bold text-slate-900 marker:hidden group-open:text-emerald-800 dark:text-slate-100 dark:group-open:text-emerald-300">
              {question}
            </summary>
            <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
