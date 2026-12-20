import { GYM, PAGES, type PageId } from '../data/gymData';

interface HeaderProps {
  activePage: PageId;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onOpenSettings: () => void;
}

const chipDark =
  '!m-0 dark:!bg-transparent dark:!text-white dark:!border-white dark:!shadow-none';

export default function Header({
  activePage,
  menuOpen,
  onToggleMenu,
  onOpenSettings,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-white dark:bg-[#1f1b45] border-b-4 border-accent">
      <div className="wrap flex items-center gap-2.5 min-h-[66px] relative">
        <a
          className="flex items-center gap-2.5 mr-auto font-display text-lg tracking-tight no-underline"
          href="#home"
        >
          <span className="w-7 h-7 rounded-full brand-mark shrink-0" aria-hidden="true" />
          {GYM.name}
        </a>

        <ul
          id="menu"
          className={`${
            menuOpen
              ? 'flex flex-col absolute left-0 right-0 top-full px-5 pt-2.5 pb-4 border-b-4 border-accent'
              : 'hidden'
          } md:flex md:flex-row md:static md:p-0 md:border-b-0 gap-1 list-none m-0 bg-white dark:bg-[#1f1b45]`}
        >
          {PAGES.map((page) => {
            const isActive = page.id === activePage;
            return (
              <li key={page.id}>
                <a
                  href={`#${page.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block px-3 py-2 rounded-full font-bold no-underline hover:bg-ink/10 ${
                    isActive ? 'bg-accent text-onaccent' : ''
                  }`}
                >
                  {page.label}
                </a>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={onOpenSettings}
          className={`chip ${chipDark}`}
          aria-label="Settings"
        >
          ⚙ Settings
        </button>

        <button
          type="button"
          onClick={onToggleMenu}
          className={`md:hidden chip ${chipDark}`}
          aria-expanded={menuOpen}
          aria-controls="menu"
        >
          Menu
        </button>
      </div>
    </header>
  );
}
