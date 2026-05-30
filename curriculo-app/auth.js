// auth.js
function cadastrarUsuario(email, senha) {
  auth.createUserWithEmailAndPassword(email, senha)
    .then((userCredential) => {
      db.collection("usuarios").doc(userCredential.user.uid).set({
        email: email,
        creditos: 0
      }).then(() => { window.location.href = "dashboard.html"; });
    })
    .catch((error) => alert("Erro ao cadastrar: " + error.message));
}

function loginUsuario(email, senha) {
  auth.signInWithEmailAndPassword(email, senha)
    .then(() => { window.location.href = "dashboard.html"; })
    .catch((error) => alert("Erro no acesso: " + error.message));
}

function deslogar() {
  auth.signOut().then(() => { window.location.href = "login.html"; });
}

if (window.location.pathname.includes("dashboard.html")) {
  auth.onAuthStateChanged((user) => {
    if (!user) window.location.href = "login.html";
  });
}