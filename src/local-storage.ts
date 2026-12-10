import { persistentAtom } from "@nanostores/persistent";
import { atom } from "nanostores";

// Consent state, persisted in localStorage. Keep the key names in sync with the privacy policy
// (src/pages/privacy.astro).

export const cookiePopupOpenAtom = persistentAtom("popup-open", true, {
  encode: JSON.stringify,
  decode: JSON.parse,
});
export const cookiesSetAtom = persistentAtom("cookies-set", false, {
  encode: JSON.stringify,
  decode: JSON.parse,
});
export const performanceCookiesEnabledAtom = persistentAtom("cookies-performance", false, {
  encode: JSON.stringify,
  decode: JSON.parse,
});
export const functionalCookiesEnabledAtom = persistentAtom("cookies-functional", false, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

/** Set when the visitor explicitly opens the cookie settings (not persisted). */
export const cookieSettingsRequestedAtom = atom(false);
