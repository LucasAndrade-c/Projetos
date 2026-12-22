import { initializeApp } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from
"https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyDAUyDy0IiP1TJjo2i8r7vS4yhcZ-6ZFxE",
    authDomain: "cr7-the-legacy.firebaseapp.com",
    projectId: "cr7-the-legacy",
    storageBucket: "cr7-the-legacy.firebasestorage.app",
    messagingSenderId: "323630835067",
    appId: "1:323630835067:web:a5f2ef29d17e54b99e09de"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { app, auth };