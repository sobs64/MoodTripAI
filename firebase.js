import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyC5aUaBQR2IdC3R9igsj9ox8S78fG2fVas",
    authDomain: "moodtripai.firebaseapp.com",
    projectId: "moodtripai",
    storageBucket: "moodtripai.firebasestorage.app",
    messagingSenderId: "565384188954",
    appId: "1:565384188954:web:affe424f04dc597dbc6da3"
};

export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider(app);
