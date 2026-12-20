import { useState } from 'react';
import {
  CLASS_CATEGORIES,
  CLASSES,
  TIMETABLE,
  type ClassCategory,
} from '../data/gymData';

export default function ClassesView() {
  const [selectedCategory, setSelectedCategory] = useState<ClassCategory>('All');

  const visibleClasses =
    selectedCategory === 'All'
      ? CLASSES
      : CLASSES.filter((gymClass) => gymClass.category === selectedCategory);

  const [headerRow, ...bodyRows] = TIMETABLE;

  return (
    <div className="animate-pop">
      <section className="banner bg-red text-white">
        <div className="wrap">
          <a className="back" href="#home">
            ← Back to home
          </a>
          <h1 className="title">Classes</h1>
          <p>Every class is coached. Beginners are always welcome.</p>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap">
          <p>
            {CLASS_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`chip ${selectedCategory === category ? 'on' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </p>

          <div>
            {visibleClasses.map((gymClass) => (
              <div
                key={gymClass.code}
                className="card p-4 mt-3 grid grid-cols-[60px_1fr] sm:grid-cols-[60px_1fr_auto] gap-4 items-center"
              >
                <span
                  className={`grid place-items-center shrink-0 w-[60px] h-[60px] rounded-full font-display text-lg ${gymClass.badgeBgClass} ${gymClass.badgeTextClass}`}
                >
                  {gymClass.code}
                </span>
                <div>
                  <h3 className="font-display text-xl">{gymClass.name}</h3>
                  <p className="opacity-75">{gymClass.description}</p>
                </div>
                <span className="inline-block justify-self-start px-3 py-0.5 rounded-full bg-ink text-white dark:bg-white dark:text-ink text-sm font-bold col-start-2 sm:col-start-auto">
                  {gymClass.minutes} min
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-10">
        <div className="wrap">
          <h2 className="h2">Weekly timetable</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] bg-white text-ink border-collapse">
              <thead>
                <tr>
                  {headerRow.map((heading) => (
                    <th key={heading} className="p-3 text-left bg-blue text-white">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, colIndex) => (
                      <td key={`${row[0]}-${colIndex}`} className="p-3 border border-ink/20">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="opacity-70 mt-2">
            Sample timetable. Edit the times in the TIMETABLE list in src/data/gymData.ts.
          </p>
          <p className="mt-4">
            <a className="back" href="#home">
              ← Back to home
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
