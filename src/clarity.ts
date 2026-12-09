import { clarity } from "clarity-js";
import { functionalCookiesEnabledAtom } from "./local-storage";

const CLARITY_CONFIG = {
    projectId: "h720d1oanw",
    upload: "https://m.clarity.ms/collect",
    track: true,
    content: true,
};

let started = false;

// `subscribe` fires immediately with the current value and again on every change.
functionalCookiesEnabledAtom.subscribe((enabled) => {
    if (enabled && !started) {
        clarity.consent();
        clarity.start(CLARITY_CONFIG);
        started = true;
        console.info("Functional cookies are enabled: Microsoft Clarity has been started.");
    } else if (!enabled && started) {
        clarity.consent(false);
        clarity.stop();
        started = false;
        console.info("Functional cookies are disabled: Microsoft Clarity has been stopped.");
    }
});
