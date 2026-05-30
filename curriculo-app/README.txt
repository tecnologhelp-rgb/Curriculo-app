PASSOS IMPORTANTES

1. Abra firebase.js
2. Cole suas credenciais Firebase
3. Abra dashboard.html
4. Substitua:
SEU_LINK_MERCADO_PAGO

Pelo seu link do Mercado Pago.

Depois publique no:
- Vercel
- Netlify

Firestore Rules:

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    match /usuarios/{userId} {
      allow read, write: if request.auth != null;
    }

    match /curriculos/{docId} {
      allow read, write: if request.auth != null;
    }
  }
}
