// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
    getDatabase,
    ref,
    child,
    get,
    push, 
    set,
    onValue,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCTdRQEvgvwij2ivEI3Zi0C7TZOIQ0TRdQ",
  authDomain: "humber-demo-ad9f3.firebaseapp.com",
  projectId: "humber-demo-ad9f3",
  storageBucket: "humber-demo-ad9f3.firebasestorage.app",
  messagingSenderId: "893426905258",
  appId: "1:893426905258:web:6f5dbcd40b2ba06f98e0d3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const database = getDatabase();

const comments = ref(database, '/comments');

console.log(comments);

onValue(
    comments,
    (snapshot) => {

        const chat = document.getElementById("chat");

        chat.replaceChildren();

        snapshot.forEach(childSnapshot => {

            const childKey = childSnapshot.key;
            const childData = childSnapshot.val();

            console.log(childData.name);

            chat.innerHTML += `<li>
                    ${childData.name} - ${childData.comment}
                </li>`;
            
        });

    }
)

const add = document.getElementById("add");

add.addEventListener("click", function() {

    const name = document.getElementById("name");
    const comment = document.getElementById("comment");

    const newMessage = push(comments);
    
    set(newMessage, {
        name: name.value,
        comment: comment.value,
        date: serverTimestamp()
    })

});