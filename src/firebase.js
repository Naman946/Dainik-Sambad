// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyCK2SAAJRhO57KvUOLFfwd_yYlsgeKmu20",
//   authDomain: "dainik-sambad-b6eab.firebaseapp.com",
//   projectId: "dainik-sambad-b6eab",
//   storageBucket: "dainik-sambad-b6eab.firebasestorage.app",
//   messagingSenderId: "19866350966",
//   appId: "1:19866350966:web:5bb9dd657777cafd17b657",
//   measurementId: "G-ZMNXQ7J6ZF"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCK2SAAJRhO57KvUOLFfwd_yYlsgeKmu20",
  authDomain: "dainik-sambad-b6eab.firebaseapp.com",
  projectId: "dainik-sambad-b6eab",
  storageBucket: "dainik-sambad-b6eab.firebasestorage.app",
  messagingSenderId: "19866350966",
  appId: "1:19866350966:web:5bb9dd657777cafd17b657",
  measurementId: "G-ZMNXQ7J6ZF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore DB
export const db = getFirestore(app);
