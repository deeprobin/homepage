import { cookieSettingsRequestedAtom } from "./local-storage";

// Any element with `data-cookie-settings` (e.g. in the static footer or the privacy policy)
// reopens the cookie dialog so visitors can change or withdraw their consent at any time.
document.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("[data-cookie-settings]")) {
    event.preventDefault();
    cookieSettingsRequestedAtom.set(true);
  }
});
