const firebaseConfig = {
  apiKey: "AIzaSyARukg4U2F3jVU0JTQN92E_D3h6yvWaSHA",
  authDomain: "curriculo-app-96b39.firebaseapp.com",
  databaseURL: "https://curriculo-app-96b39-default-rtdb.firebaseio.com",
  projectId: "curriculo-app-96b39",
  storageBucket: "curriculo-app-96b39.firebasestorage.app",
  messagingSenderId: "193707989258",
  appId: "1:193707989258:web:301f27d496be2bd20142f3"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();
