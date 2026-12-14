"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";

interface ConsentState {
  essential: true;
  thirdPartyEmbeds: boolean;
  responded: boolean;
}

interface ConsentContextValue extends ConsentState {
  bannerOpen: boolean;
  acceptAll: () => void;
  essentialOnly: () => void;
  enableThirdPartyEmbeds: () => void;
  reopenBanner: () => void;
}

const STORAGE_KEY = "ah_privacy_consent_v1";
const CONSENT_EVENT = "ah-privacy-consent-updated";
const SERVER_SENTINEL = "__SSR__";

const ConsentContext = createContext<ConsentContextValue>({
  essential: true,
  thirdPartyEmbeds: false,
  responded: false,
  bannerOpen: false,
  acceptAll: () => {},
  essentialOnly: () => {},
  enableThirdPartyEmbeds: () => {},
  reopenBanner: () => {},
});

function subscribe(callback: () => void): () => void {
  const onChange = () => callback();
  window.addEventListener("storage", onChange);
  window.addEventListener(CONSENT_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CONSENT_EVENT, onChange);
  };
}

function getSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string {
  return SERVER_SENTINEL;
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const rawStored = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [forceOpen, setForceOpen] = useState(false);

  let state: ConsentState = {
    essential: true,
    thirdPartyEmbeds: false,
    responded: false,
  };
  let bannerOpen = false;

  if (rawStored === SERVER_SENTINEL) {
    state = { essential: true, thirdPartyEmbeds: false, responded: true };
    bannerOpen = false;
  } else if (rawStored) {
    try {
      const parsed = JSON.parse(rawStored) as Partial<ConsentState>;
      state = {
        essential: true,
        thirdPartyEmbeds: Boolean(parsed.thirdPartyEmbeds),
        responded: true,
      };
      bannerOpen = forceOpen;
    } catch {
      bannerOpen = true;
    }
  } else {
    bannerOpen = true;
  }

  const persist = useCallback((thirdPartyEmbeds: boolean) => {
    const next: ConsentState = {
      essential: true,
      thirdPartyEmbeds,
      responded: true,
    };
    setForceOpen(false);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...next, updatedAt: new Date().toISOString() })
      );
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const acceptAll = useCallback(() => persist(true), [persist]);
  const essentialOnly = useCallback(() => persist(false), [persist]);
  const enableThirdPartyEmbeds = useCallback(() => persist(true), [persist]);
  const reopenBanner = useCallback(() => setForceOpen(true), []);

  return (
    <ConsentContext.Provider
      value={{
        ...state,
        bannerOpen,
        acceptAll,
        essentialOnly,
        enableThirdPartyEmbeds,
        reopenBanner,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  return useContext(ConsentContext);
}
