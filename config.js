// =====================================================================
// CONFIGURAÇÃO DO SISTEMA — Batistuta Salgados Gourmet (Firebase)
// No console do Firebase: Configurações do projeto (engrenagem) > Geral >
// "Seus apps" > app da Web > "Configuração do SDK" (opção "Config").
// Copie apiKey, authDomain e projectId para cá.
// Enquanto estiverem vazios, o painel funciona em MODO DEMONSTRAÇÃO
// e o site só envia o pedido pelo WhatsApp (como hoje).
// Esses valores podem ficar públicos: quem protege os dados são as
// regras do Firestore (arquivo firestore.rules).
// =====================================================================
window.BATISTUTA_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyDGkT06ok5yesnVFzhUZAs117I0ziC7xTU',        // ex.: 'AIzaSy...'
    authDomain: 'batistuta-aea03.firebaseapp.com',    // ex.: 'batistuta-xxxx.firebaseapp.com'
    projectId: 'batistuta-aea03',     // ex.: 'batistuta-xxxx'
    // --- Proteção contra pedidos falsos (App Check). Veja o LEIA-ME.
    // Enquanto os dois ficarem vazios, nada muda no site nem no painel.
    appId: '',          // na mesma tela do Config: ex.: '1:123456789:web:abc123'
    appCheckKey: ''     // "chave do site" do reCAPTCHA v3
  }
};
