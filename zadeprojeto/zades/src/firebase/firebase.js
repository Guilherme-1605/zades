import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyCHPMrOMuVmW64_qXk-kHssCmIqozDt4-E",
    authDomain: "zades-57b26.firebaseapp.com",
    projectId: "zades-57b26",
    storageBucket: "zades-57b26.firebasestorage.app",
    messagingSenderId: "1039683278241",
    appId: "1:1039683278241:web:1390de2cada228b412e7e0",
    measurementId: "G-3J2ZECKK2S"
    };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
