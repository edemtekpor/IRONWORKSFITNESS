import { TRAINERS } from '../data/gymData';

export default function TrainersView() {
  return (
    <div className="animate-pop">
      <section className="banner bg-blue text-white">
        <div className="wrap">
          <a className="back" href="#home">
            ← Back to home
          </a>
          <h1 className="title">Your coaches</h1>
          <p>Qualified, friendly, and happy to answer questions.</p>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap">
          <div>
            {TRAINERS.map((trainer) => (
              <div
                key={trainer.initials}
                className="card p-4 mt-3 grid grid-cols-[60px_1fr] sm:grid-cols-[60px_1fr_auto] gap-4 items-center"
              >
                <span
                  className={`grid place-items-center shrink-0 w-[60px] h-[60px] rounded-full font-display text-lg ${trainer.badgeBgClass} ${trainer.badgeTextClass}`}
                >
                  {trainer.initials}
                </span>
                <div>
                  <h3 className="font-display text-xl">{trainer.name}</h3>
                  <p className="opacity-75">{trainer.bio}</p>
                </div>
                <span className="inline-block justify-self-start px-3 py-0.5 rounded-full bg-ink text-white dark:bg-white dark:text-ink text-sm font-bold col-start-2 sm:col-start-auto">
                  {trainer.tag}
                </span>
              </div>
            ))}
          </div>
          <p className="opacity-70 mt-4">
            Sample coaches. Replace the names and bios in the TRAINERS list in src/data/gymData.ts.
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
