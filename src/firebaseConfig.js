import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDacsrgnD6PHaDePgVcnTa_-cXdEJwt2eI",
  authDomain: "boltxgaming-405cf.firebaseapp.com",
  projectId: "boltxgaming-405cf",
  storageBucket: "boltxgaming-405cf.appspot.com",
  messagingSenderId: "920789880199",
  appId: "1:920789880199:web:067709fea1e87a8e075722"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);