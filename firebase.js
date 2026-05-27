import { initializeApp } from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc
} from
"https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {

    apiKey: "AIzaSyDOHwqn3jHXq4G0PgL8lIXjHjXrRrD7SfM",

    authDomain: "code-editor-b6878.firebaseapp.com",

    projectId: "code-editor-b6878",

    storageBucket: "code-editor-b6878.firebasestorage.app",

    messagingSenderId: "35023504487",

    appId: "1:35023504487:web:377338ea12f99e65fdc0c2"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

window.saveCodeToFirebase =
async function(language, code, output) {

    try {

        await addDoc(
            collection(db, "submissions"),
            {

                language: language,

                code: code,

                output: output,

                createdAt: new Date()
            }
        );

        console.log("Saved to Firebase");

    } catch (error) {

        console.log(error);
    }
}