import { useState } from 'react';
import { FAQ, PLANS } from '../data/gymData';

type BillingCycle = 'monthly' | 'yearly';

export default function PricingView() {
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const isYearly = billing === 'yearly';

  return (
    <div className="animate-pop">
      <section className="banner bg-green text-ink">
        <div className="wrap">
          <a className="back" href="#home">
            ← Back to home
          </a>
          <h1 className="title">Membership</h1>
          <p>No joining fee. No long contract.</p>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap">
          <p>
            <button
              type="button"
              className={`chip ${!isYearly ? 'on' : ''}`}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              className={`chip ${isYearly ? 'on' : ''}`}
              onClick={() => setBilling('yearly')}
            >
              Yearly (save 20%)
            </button>
          </p>

          <div className="grid md:grid-cols-3 gap-5 mt-2">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl border-[3px] p-7 ${plan.shadowClass} ${
                  plan.highlighted
                    ? 'bg-blue text-white border-blue scale-[1.03]'
                    : 'card !border-ink'
                }`}
              >
                <span
                  className={`grid place-items-center w-16 h-16 rounded-full font-display text-xl text-white mb-3 shadow-[inset_0_0_0_8px_rgba(255,255,255,0.25)] ${plan.badgeBgClass}`}
                >
                  {plan.name[0]}
                </span>
                <h3 className="font-display text-xl mb-1">{plan.name}</h3>
                <div className="font-display text-5xl tracking-tight">
                  ${isYearly ? plan.yearly : plan.monthly}
                </div>
                <div className="opacity-75">
                  {isYearly ? 'per month, billed yearly' : 'per month'}
                </div>
                <ul className="list-disc pl-5 my-4 space-y-1">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a className={`btn ${plan.highlighted ? 'btn-a' : 'btn-l'}`} href="#contact">
                  Join {plan.name}
                </a>
              </div>
            ))}
          </div>

          <p className="opacity-70 mt-3">
            Sample prices. Change them in the PLANS list in src/data/gymData.ts.
          </p>
        </div>
      </section>

      <section className="pb-10">
        <div className="wrap">
          <h2 className="h2">Common questions</h2>
          <div className="space-y-2">
            {FAQ.map((item) => (
              <details key={item.question} className="card open:!border-accent">
                <summary className="p-4 font-bold cursor-pointer">{item.question}</summary>
                <p className="px-4 pb-4">{item.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6">
            <a className="back" href="#home">
              ← Back to home
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
