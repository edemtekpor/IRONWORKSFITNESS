import { useEffect, useState } from 'react';
import ClassesView from './components/ClassesView';
import ContactView from './components/ContactView';
import Footer from './components/Footer';
import Header from './components/Header';
import HomeView from './components/HomeView';
import PricingView from './components/PricingView';
import SettingsDialog from './components/SettingsDialog';
import TrainersView from './components/TrainersView';
import {
  DEFAULT_PREFS,
  GYM,
  PAGES,
  PREFS_STORAGE_KEY,
  type PageId,
  type UserPrefs,
} from './data/gymData';

function resolvePageFromHash(): PageId {
  const hash = window.location.hash.slice(1);
  const match = PAGES.find((page) => page.id === hash);
  return match ? match.id : 'home';
}

function loadPrefs(): UserPrefs {
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFS };
    const parsed = JSON.parse(raw) as Partial<UserPrefs>;
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      accent:
        parsed.accent && ['red', 'blue', 'green', 'purple', 'orange'].includes(parsed.accent)
          ? parsed.accent
          : DEFAULT_PREFS.accent,
      size: parsed.size === 90 || parsed.size === 115 ? parsed.size : 100,
      motion: parsed.motion === 'off' ? 'off' : 'on',
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => resolvePageFromHash());
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [prefs, setPrefs] = useState<UserPrefs>(() => loadPrefs());

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(resolvePageFromHash());
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const pageMeta = PAGES.find((page) => page.id === activePage);
    document.title =
      activePage === 'home' || !pageMeta ? GYM.name : `${pageMeta.label} | ${GYM.name}`;
  }, [activePage]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', prefs.theme === 'dark');
    root.dataset.accent = prefs.accent;
    root.dataset.motion = prefs.motion;
    root.style.fontSize = `${prefs.size}%`;

    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage write failures (e.g. private browsing restrictions)
    }
  }, [prefs]);

  const handleUpdatePrefs = (next: Partial<UserPrefs>) => {
    setPrefs((prev) => ({ ...prev, ...next }));
  };

  const handleResetPrefs = () => {
    setPrefs({ ...DEFAULT_PREFS });
  };

  return (
    <>
      <Header
        activePage={activePage}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((open) => !open)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main id="main">
        {activePage === 'home' && <HomeView />}
        {activePage === 'classes' && <ClassesView />}
        {activePage === 'trainers' && <TrainersView />}
        {activePage === 'pricing' && <PricingView />}
        {activePage === 'contact' && <ContactView />}
      </main>

      <Footer />

      <SettingsDialog
        open={settingsOpen}
        prefs={prefs}
        onChange={handleUpdatePrefs}
        onReset={handleResetPrefs}
        onClose={() => setSettingsOpen(false)}
      />
    </>
  );
}
