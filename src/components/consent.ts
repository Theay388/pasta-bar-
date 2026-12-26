'use client';
import { useEffect, useState } from 'react';

/** Tiny consent store (localStorage). Only external service so far: Google Maps. */
const KEY = 'gpb-consent';
export type Consent = { maps: boolean };
const EVT = 'gpb-consent-change';

export function readConsent(): Consent {
  try { return { maps: false, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { maps: false }; }
}
export function writeConsent(c: Consent) {
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch { /* private mode */ }
  window.dispatchEvent(new CustomEvent(EVT));
}
export function useConsent(): [Consent, (c: Consent) => void] {
  const [c, setC] = useState<Consent>({ maps: false });
  useEffect(() => {
    setC(readConsent());
    const on = () => setC(readConsent());
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, []);
  return [c, writeConsent];
}
export const openCookieSettings = () => window.dispatchEvent(new CustomEvent('gpb-open-cookie-settings'));
