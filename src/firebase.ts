import type { FirebaseOptions } from "firebase/app";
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

let started = false;

/**
 * Loads and starts Firebase Performance Monitoring and Google Analytics.
 * The SDK is imported lazily so that no request to Google is made before the visitor has consented.
 */
async function startFirebase(): Promise<void> {
  started = true;
  const [{ initializeApp }, { initializePerformance }, { getAnalytics, isSupported }] = await Promise.all([
    import("firebase/app"),
    import("firebase/performance"),
    import("firebase/analytics"),
  ]);

  const app = initializeApp(firebaseConfig, { automaticDataCollectionEnabled: true });
  initializePerformance(app, { dataCollectionEnabled: true, instrumentationEnabled: true });
  if (await isSupported()) {
    getAnalytics(app);
  }
  console.info("Performance cookies are enabled: Firebase Performance and Google Analytics have been started.");
}

// `subscribe` fires immediately with the current value and again on every change.
performanceCookiesEnabledAtom.subscribe((enabled) => {
  if (enabled && !started) {
    void startFirebase();
  } else if (!enabled && started) {
    // Firebase cannot be torn down at runtime; reload so it is not initialised again.
    location.reload();
  }
});
