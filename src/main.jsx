import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
// import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAprwVp540EVUB_xir0B3ohf1UTiT7nauE",
  authDomain: "my-app-be293.firebaseapp.com",
  projectId: "my-app-be293",
  storageBucket: "my-app-be293.firebasestorage.app",
  messagingSenderId: "1036964784439",
  appId: "1:1036964784439:web:b7859f60d7028eb4d0d2b2",
  measurementId: "G-6LGKMYY3XZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);