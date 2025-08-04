import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCmMXftQ-wXLIGVxq7to8nxx7azDd02ViA",
  authDomain: "vend123.firebaseapp.com",
  databaseURL: "https://vend123-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "vend123",
  storageBucket: "vend123.firebasestorage.app",
  messagingSenderId: "930486159048",
  appId: "1:930486159048:web:7abc30f146a7b193f487fd"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

export {
  auth,
  onAuthStateChanged, // ✅ Now this works because it's imported above
  provider,
  signInWithPopup,
  signOut,
  db
};