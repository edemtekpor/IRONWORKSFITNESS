import { useEffect, useRef, type MouseEvent } from 'react';
import {
  ACCENTS,
  type MotionMode,
  type TextSize,
  type ThemeMode,
  type UserPrefs,
} from '../data/gymData';

interface SettingsDialogProps {
  open: boolean;
  prefs: UserPrefs;
  onChange: (next: Partial<UserPrefs>) => void;
  onReset: () => void;
  onClose: () => void;
}

const TEXT_SIZES: { value: TextSize; label: string }[] = [
  { value: 90, label: 'Small' },
  { value: 100, label: 'Normal' },
  { value: 115, label: 'Large' },
];

const THEMES: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const MOTIONS: { value: MotionMode; label: string }[] = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
];

export default function SettingsDialog({
  open,
  prefs,
  onChange,
  onReset,
  onClose,
}: SettingsDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="m-auto rounded-2xl border-[3px] border-ink bg-white text-ink p-6 w-[min(92vw,380px)]"
    >
      <h2 className="h2 !text-2xl">Settings</h2>

      <fieldset className="mb-4 border-0 p-0">
        <legend className="font-extrabold mb-2 p-0">Theme</legend>
        <div className="flex flex-wrap">
          {THEMES.map((item) => (
            <button
              key={item.value}
              type="button"
              className="chip"
              aria-pressed={prefs.theme === item.value}
              onClick={() => onChange({ theme: item.value })}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-4 border-0 p-0">
        <legend className="font-extrabold mb-2 p-0">Accent colour</legend>
        <div className="flex flex-wrap">
          {ACCENTS.map((accent) => (
            <button
              key={accent.name}
              type="button"
              className={`w-9 h-9 mr-2.5 rounded-full border-[3px] border-transparent aria-pressed:border-ink aria-pressed:ring-2 aria-pressed:ring-white cursor-pointer ${accent.bgClass}`}
              aria-pressed={prefs.accent === accent.name}
              aria-label={accent.name}
              onClick={() => onChange({ accent: accent.name })}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-4 border-0 p-0">
        <legend className="font-extrabold mb-2 p-0">Text size</legend>
        <div className="flex flex-wrap">
          {TEXT_SIZES.map((item) => (
            <button
              key={item.value}
              type="button"
              className="chip"
              aria-pressed={prefs.size === item.value}
              onClick={() => onChange({ size: item.value })}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-4 border-0 p-0">
        <legend className="font-extrabold mb-2 p-0">Animations</legend>
        <div className="flex flex-wrap">
          {MOTIONS.map((item) => (
            <button
              key={item.value}
              type="button"
              className="chip"
              aria-pressed={prefs.motion === item.value}
              onClick={() => onChange({ motion: item.value })}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex gap-2">
        <button
          type="button"
          className="btn btn-l !text-ink !border-ink dark:!text-ink dark:!border-ink"
          onClick={onReset}
        >
          Reset
        </button>
        <button type="button" className="btn btn-a" onClick={onClose}>
          Done
        </button>
      </div>
    </dialog>
  );
}
