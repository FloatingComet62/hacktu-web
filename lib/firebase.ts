import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { firebaseProjectConfig } from "./firebase-project";

export function usesSameOriginAuth() {
  return typeof window !== "undefined" && window.location.protocol === "https:";
}

const firebaseConfig = {
  ...firebaseProjectConfig,
  authDomain: usesSameOriginAuth()
    ? window.location.host
    : `${firebaseProjectConfig.projectId}.firebaseapp.com`,
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
