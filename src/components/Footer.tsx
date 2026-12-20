import { GYM, PAGES } from '../data/gymData';

export default function Footer() {
  return (
    <footer className="mt-10 text-white border-t-[6px] border-yellow bg-gradient-to-b from-ink to-[#2a1b6b] py-9">
      <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-white/80">
        <div>
          <b className="text-white">{GYM.name}</b>
          <p>{GYM.address}</p>
          <p>{GYM.phone}</p>
          <p>{GYM.email}</p>
        </div>
        <div>
          <b className="text-white">Opening hours</b>
          {GYM.hours.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <div>
          <b className="text-white">Pages</b>
          <nav className="flex flex-col">
            {PAGES.map((page) => (
              <a key={page.id} className="text-white font-semibold" href={`#${page.id}`}>
                {page.label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <p>© {new Date().getFullYear()} {GYM.name}</p>
          <p>
            <a className="text-white" href="#home">
              ↑ Back to home
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
