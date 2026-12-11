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
    apiKey: '',        // ex.: 'AIzaSy...'
    authDomain: '',    // ex.: 'batistuta-xxxx.firebaseapp.com'
    projectId: ''      // ex.: 'batistuta-xxxx'
  }
};
