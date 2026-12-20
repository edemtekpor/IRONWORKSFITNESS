import { useState, type FormEvent } from 'react';
import { PERKS, STATS, TILES } from '../data/gymData';

const TICKER_ITEMS = Array.from({ length: 8 }, (_, index) => index);

export default function HomeView() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmiResult, setBmiResult] = useState('');

  const handleBmiSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const kg = Number(weight);
    const meters = Number(height) / 100;
    if (!kg || !meters) return;

    const value = kg / (meters * meters);
    const category =
      value < 18.5
        ? 'underweight range'
        : value < 25
          ? 'healthy range'
          : value < 30
            ? 'overweight range'
            : 'obese range';

    setBmiResult(
      `Your BMI is ${value.toFixed(1)}, which is in the ${category}. BMI is only a rough guide. A coach can give you a fuller picture.`
    );
  };

  return (
    <div className="animate-pop">
      <section className="relative overflow-hidden pt-16 pb-12 text-white bg-gradient-to-br from-accent via-purple to-blue">
        <div aria-hidden="true">
          <i className="absolute w-36 h-36 rounded-full bg-yellow -top-10 right-[8%] animate-float" />
          <i className="absolute w-20 h-20 rounded-full bg-green top-1/3 -right-5 animate-float [animation-delay:-2s]" />
          <i className="absolute w-16 h-16 rounded-full border-[12px] border-red top-[12%] left-[46%] animate-float [animation-delay:-4s]" />
          <i className="absolute w-28 h-28 rounded-full border-[14px] border-white bottom-[20%] -left-10 animate-float [animation-delay:-1s]" />
        </div>

        <div className="wrap relative">
          <h1 className="font-display text-5xl sm:text-7xl leading-[1.15] tracking-tight mb-4">
            <span className="inline-block bg-yellow text-ink px-3 rounded-2xl -rotate-2 shadow-[6px_6px_0_#14122b]">
              Strong starts
            </span>
            <br />
            <span className="inline-block bg-green text-ink px-3 rounded-2xl rotate-1 ml-3 mt-2 shadow-[6px_6px_0_#14122b]">
              on Monday.
            </span>
          </h1>
          <p className="max-w-xl text-xl">
            Free weights, coached classes and a floor that is never too crowded. Come in for a
            free trial and see if it fits.
          </p>
          <div className="flex flex-wrap gap-3 my-6">
            <a className="btn btn-y" href="#contact">
              Book a free trial
            </a>
            <a className="btn btn-l !text-white !border-white" href="#pricing">
              See membership prices
            </a>
          </div>

          <svg
            className="w-full h-auto block"
            viewBox="0 0 900 130"
            role="img"
            aria-label="A barbell loaded with colourful plates"
          >
            <rect x="10" y="58" width="880" height="14" rx="7" fill="#c9cbd2" />
            <g id="barbell-side">
              <rect x="120" y="47" width="14" height="36" fill="#555" />
              <rect x="140" y="8" width="38" height="114" rx="6" fill="#ff2d55" />
              <rect x="182" y="18" width="32" height="94" rx="6" fill="#2563ff" />
              <rect x="218" y="28" width="26" height="74" rx="5" fill="#ffd60a" />
              <rect x="248" y="38" width="22" height="54" rx="5" fill="#00c853" />
              <rect
                x="274"
                y="46"
                width="14"
                height="38"
                rx="4"
                fill="#fff"
                stroke="#14122b"
              />
            </g>
            <use href="#barbell-side" transform="translate(900 0) scale(-1 1)" />
          </svg>
        </div>
      </section>

      <div
        aria-hidden="true"
        className="bg-ink text-yellow overflow-hidden whitespace-nowrap border-y-4 border-yellow -rotate-1 -mx-2 my-5"
      >
        <div className="inline-block animate-slide font-display text-3xl">
          {TICKER_ITEMS.map((item) => (
            <span key={item}>
              <span className="px-6 py-2 inline-block">LIFT</span>
              <span className="px-6 py-2 inline-block text-red">SWEAT</span>
              <span className="px-6 py-2 inline-block text-green">REPEAT</span>
            </span>
          ))}
        </div>
      </div>

      <section className="py-6">
        <div className="wrap grid grid-cols-2 md:grid-cols-4 gap-4 text-center font-bold">
          {STATS.map((stat) => (
            <div key={stat.label} className="card !border-[3px] !border-ink p-4">
              <b className={`block font-display text-4xl ${stat.colorClass}`}>{stat.value}</b>
              {stat.label}
            </div>
          ))}
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <h2 className="h2">Where to?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TILES.map((tile) => (
              <a
                key={tile.id}
                href={`#${tile.id}`}
                className={`relative overflow-hidden flex flex-col justify-end gap-1 min-h-[180px] p-5 rounded-3xl border-[3px] border-ink no-underline shadow-[6px_6px_0_#14122b] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_#14122b] ${tile.bgClass} ${tile.textClass}`}
              >
                <span className="absolute -top-8 -right-8 w-32 h-32 rounded-full border-[22px] border-white/40" />
                <b className="font-display text-2xl">{tile.title}</b>
                <span className="max-w-[80%]">{tile.subtitle}</span>
                <span className="absolute right-4 bottom-3 font-display text-2xl">→</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <h2 className="h2">What you get</h2>
          <div className="max-w-2xl space-y-5">
            {PERKS.map((perk) => (
              <div
                key={perk.title}
                className={`card py-4 px-5 rounded-l-none border-l-[12px] ${perk.borderClass}`}
              >
                <h3 className="font-display text-xl mb-1">{perk.title}</h3>
                <p>{perk.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <div className="card !border-[3px] !border-ink p-6 max-w-lg shadow-[8px_8px_0_#2563ff] text-ink dark:text-white">
            <h2 className="h2">Check your BMI</h2>
            <form onSubmit={handleBmiSubmit}>
              <label className="lbl" htmlFor="kg">
                Weight (kg)
              </label>
              <input
                className="inp"
                id="kg"
                name="kg"
                type="number"
                min="20"
                max="300"
                step="0.1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
              />
              <label className="lbl" htmlFor="cm">
                Height (cm)
              </label>
              <input
                className="inp"
                id="cm"
                name="cm"
                type="number"
                min="100"
                max="250"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
              />
              <p className="mt-4">
                <button className="btn" type="submit">
                  Calculate
                </button>
              </p>
            </form>
            {bmiResult && (
              <p className="mt-3" aria-live="polite">
                {bmiResult}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="wrap">
          <h2 className="h2">From our members</h2>
          <blockquote className="card border-l-[10px] !border-l-purple p-5 mb-5 max-w-xl m-0">
            I had never touched a barbell. Three months later I am squatting my own bodyweight.
            <cite className="block not-italic opacity-70 text-sm">Sample member, joined 2025</cite>
          </blockquote>
          <blockquote className="card border-l-[10px] !border-l-purple p-5 max-w-xl m-0">
            The early morning crowd is friendly and the equipment is always free.
            <cite className="block not-italic opacity-70 text-sm">Sample member, joined 2024</cite>
          </blockquote>
        </div>
      </section>

      <section className="py-16 text-white bg-gradient-to-r from-purple to-red">
        <div className="wrap">
          <h2 className="h2">Your first session is free.</h2>
          <p className="mb-4">Tell us your goal and we will book a time.</p>
          <a className="btn btn-y" href="#contact">
            Book now
          </a>
        </div>
      </section>
    </div>
  );
}
