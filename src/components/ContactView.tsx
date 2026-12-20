import { useState, type FormEvent } from 'react';
import { GYM } from '../data/gymData';

const GOALS = ['Build muscle', 'Lose weight', 'Get fitter', 'Learn the basics'];

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState(GOALS[0]);
  const [message, setMessage] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setConfirmation(`Thanks ${name}. We will contact you soon to book your free trial.`);
    setName('');
    setEmail('');
    setGoal(GOALS[0]);
    setMessage('');
  };

  return (
    <div className="animate-pop">
      <section className="banner bg-orange text-ink">
        <div className="wrap">
          <a className="back" href="#home">
            ← Back to home
          </a>
          <h1 className="title">Book a free trial</h1>
          <p>Tell us your goal and we will get in touch.</p>
        </div>
      </section>

      <section className="py-10">
        <div className="wrap grid md:grid-cols-2 gap-8">
          <div>
            <form onSubmit={handleSubmit}>
              <label className="lbl" htmlFor="name">
                Your name
              </label>
              <input
                className="inp"
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label className="lbl" htmlFor="email">
                Email
              </label>
              <input
                className="inp"
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <label className="lbl" htmlFor="goal">
                Your main goal
              </label>
              <select
                className="inp"
                id="goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              >
                {GOALS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <label className="lbl" htmlFor="msg">
                Anything else?
              </label>
              <textarea
                className="inp"
                id="msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <p className="mt-4">
                <button className="btn btn-a" type="submit">
                  Book my free trial
                </button>
              </p>
            </form>

            {confirmation && (
              <p className="mt-3 font-extrabold text-green" aria-live="polite">
                {confirmation}
              </p>
            )}
          </div>

          <div>
            <h2 className="h2">Find us</h2>
            <p>{GYM.address}</p>
            <p>
              Phone: {GYM.phone}
              <br />
              Email: {GYM.email}
            </p>
            <div className="card min-h-[200px] grid place-items-center text-center mt-4 !border-[3px] !border-ink">
              <p className="opacity-70">Paste your Google Maps embed here.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap pb-10">
        <a className="back" href="#home">
          ← Back to home
        </a>
      </div>
    </div>
  );
}
