import { type FirebaseOptions, initializeApp } from "firebase/app";
import { initializePerformance } from "firebase/performance";
import { performanceCookiesEnabledAtom } from "./local-storage";

// Public Firebase web configuration. These values identify the project and are not secrets.
// See https://firebase.google.com/docs/projects/api-keys
const firebaseConfig: FirebaseOptions = {
    apiKey: "AIzaSyCUd3Va9qvnv0TDtn1fGVoNmKhHGFh1Y9A",
    authDomain: "website-17fc7.firebaseapp.com",
    projectId: "website-17fc7",
    storageBucket: "website-17fc7.appspot.com",
    messagingSenderId: "159365300949",
    appId: "1:159365300949:web:38df18ee6e3a3bc6a9185c",
    measurementId: "G-C7GD5ZZQ8T",
};

const app = initializeApp(firebaseConfig, { automaticDataCollectionEnabled: false });
const performance = initializePerformance(app, { dataCollectionEnabled: false, instrumentationEnabled: false });

let analyticsStarted = false;

async function startAnalytics(): Promise<void> {
    const { getAnalytics, isSupported } = await import("firebase/analytics");
    if (!(await isSupported())) {
        console.info("Google Analytics is not supported in this browser.");
        return;
    }
    getAnalytics(app);
    analyticsStarted = true;
    console.info("Performance cookies are enabled: Google Analytics has been started.");
}

// `subscribe` fires immediately with the current value and again on every change.
performanceCookiesEnabledAtom.subscribe((enabled) => {
    app.automaticDataCollectionEnabled = enabled;
    performance.dataCollectionEnabled = enabled;
    performance.instrumentationEnabled = enabled;

    if (enabled && !analyticsStarted) {
        void startAnalytics();
    } else if (!enabled && analyticsStarted) {
        // Analytics cannot be torn down at runtime; reload so it is not initialised again.
        location.reload();
    }
});
