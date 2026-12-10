import { Button } from "@kobalte/core/button";
import { Dialog } from "@kobalte/core/dialog";
import { Switch } from "@kobalte/core/switch";
import { useStore } from "@nanostores/solid";
import { createSignal } from "solid-js";
import {
  cookiePopupOpenAtom,
  cookieSettingsRequestedAtom,
  cookiesSetAtom,
  functionalCookiesEnabledAtom,
  performanceCookiesEnabledAtom,
} from "../../local-storage";
import "./style.scss";
import "./switch.scss";
import "./button.scss";

export const CookieDialog = () => {
  const $choicePending = useStore(cookiePopupOpenAtom);
  const $settingsRequested = useStore(cookieSettingsRequestedAtom);
  // Do not cover the privacy policy with the dialog, so it can be read before deciding.
  const isPrivacyPage = window.location.pathname.startsWith("/privacy");
  const dialogOpen = () => $settingsRequested() || ($choicePending() && !isPrivacyPage);

  const [performanceCookiesEnabled, setPerformanceCookiesEnabled] = createSignal(
    cookiesSetAtom.get() ? performanceCookiesEnabledAtom.get() : false,
  );
  const [functionalCookiesEnabled, setFunctionalCookiesEnabled] = createSignal(
    cookiesSetAtom.get() ? functionalCookiesEnabledAtom.get() : false,
  );

  const useCookies = () => {
    performanceCookiesEnabledAtom.set(performanceCookiesEnabled());
    functionalCookiesEnabledAtom.set(functionalCookiesEnabled());

    cookiesSetAtom.set(true);
    cookiePopupOpenAtom.set(false);
    cookieSettingsRequestedAtom.set(false);
  };

  return (
    <Dialog modal={true} open={dialogOpen()}>
      <Dialog.Portal>
        <Dialog.Overlay class="dialog__overlay" />
        <div class="dialog__positioner">
          <Dialog.Content class="dialog__content">
            <div class="dialog__header">
              <Dialog.Title class="dialog__title">Cookies</Dialog.Title>
            </div>
            <Dialog.Description as="div" class="dialog__description">
              Welcome to my website.
              <br />
              <br />
              Apart from what is technically required, this website only uses analytics services if you agree. You can
              change your choice at any time via “Cookie settings” at the bottom of the page. For more information,
              please see the{" "}
              <a href="/privacy/" title="Privacy policy">
                privacy policy
              </a>
              .
              <br />
              <div class="cookie-type-selection">
                <Switch class="switch" checked={true} readOnly={true}>
                  <Switch.Input class="switch__input" />
                  <Switch.Control class="switch__control">
                    <Switch.Thumb class="switch__thumb" />
                  </Switch.Control>
                  <Switch.Label class="switch__label">Required</Switch.Label>
                </Switch>
                <Switch class="switch" checked={performanceCookiesEnabled()} onChange={setPerformanceCookiesEnabled}>
                  <Switch.Input class="switch__input" />
                  <Switch.Control class="switch__control">
                    <Switch.Thumb class="switch__thumb" />
                  </Switch.Control>
                  <Switch.Label class="switch__label">
                    Performance &amp; analytics (Firebase, Google Analytics)
                  </Switch.Label>
                </Switch>
                <Switch class="switch" checked={functionalCookiesEnabled()} onChange={setFunctionalCookiesEnabled}>
                  <Switch.Input class="switch__input" />
                  <Switch.Control class="switch__control">
                    <Switch.Thumb class="switch__thumb" />
                  </Switch.Control>
                  <Switch.Label class="switch__label">Usage analytics (Microsoft Clarity)</Switch.Label>
                </Switch>
              </div>
              <div class="cookie-button-group">
                <Button
                  class="cookie-button"
                  onClick={() => {
                    setPerformanceCookiesEnabled(true);
                    setFunctionalCookiesEnabled(true);

                    setTimeout(useCookies, 300);
                  }}
                >
                  Accept all
                </Button>
                <Button class="cookie-button cookie-button--small" onClick={useCookies}>
                  Accept selected
                </Button>
                <Button
                  class="cookie-button cookie-button--small"
                  onClick={() => {
                    setPerformanceCookiesEnabled(false);
                    setFunctionalCookiesEnabled(false);

                    setTimeout(useCookies, 300);
                  }}
                >
                  Decline everything
                </Button>
              </div>
              <br />
              <div class="cookie-links">
                <a href="/privacy/" title="Privacy policy">
                  Privacy policy
                </a>
                <a href="https://lindnerit.io/legal-details" title="Legal details">
                  Legal details
                </a>
              </div>
            </Dialog.Description>
          </Dialog.Content>
        </div>
      </Dialog.Portal>
    </Dialog>
  );
};
