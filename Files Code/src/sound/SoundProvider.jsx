import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  gearSoundStart,
  gearSoundStop,
  gearSoundUpdate,
  playClickSound,
  prepareAudio,
  stopAllSounds,
} from './audioEngine';

const STORAGE_KEY = 'hey-arya:sound';

const SoundContext = createContext(null);

/**
 * Sound is OFF by default and only ever plays after the visitor explicitly
 * enables it. The choice is remembered in localStorage. Nothing plays on load.
 */
export function SoundProvider({ children }) {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(STORAGE_KEY) === 'on';
    } catch {
      return false;
    }
  });

  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {
      /* storage unavailable — sound still works for this visit */
    }
  }, [enabled]);

  useEffect(
    () => () => {
      stopAllSounds();
    },
    [],
  );

  const toggle = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;
    setEnabled(next);

    if (next) {
      // Called from a click/tap handler, so the browser allows audio to start.
      prepareAudio().then(() => {
        if (enabledRef.current) playClickSound();
      });
    } else {
      stopAllSounds();
    }
  }, []);

  const playClick = useCallback(() => {
    if (enabledRef.current) playClickSound();
  }, []);

  const gearStart = useCallback((rate) => {
    if (enabledRef.current) gearSoundStart(rate);
  }, []);

  const gearUpdate = useCallback((rate) => {
    if (enabledRef.current) gearSoundUpdate(rate);
  }, []);

  const gearStop = useCallback(() => {
    gearSoundStop();
  }, []);

  const value = useMemo(
    () => ({ enabled, toggle, playClick, gearStart, gearUpdate, gearStop }),
    [enabled, toggle, playClick, gearStart, gearUpdate, gearStop],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const value = useContext(SoundContext);
  if (!value) throw new Error('useSound must be used inside <SoundProvider>');
  return value;
}
