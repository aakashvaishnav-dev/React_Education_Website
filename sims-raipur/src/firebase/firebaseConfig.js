import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {

    apiKey: "AIzaSyDaISEQqm9f7hm2R1cmwlDznLmVc_pOBfs",

    authDomain: "sims-website-c876a.firebaseapp.com",

    projectId: "sims-website-c876a",

    storageBucket: "sims-website-c876a.firebasestorage.app",

    messagingSenderId: "376956010600",

    appId: "1:376956010600:web:6a62f3aaed657ab3e9fbdd"

};

const app = initializeApp(firebaseConfig);

// Services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);