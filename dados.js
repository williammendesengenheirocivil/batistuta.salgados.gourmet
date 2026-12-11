// =====================================================================
// CARDÁPIO PADRÃO — usado pelo site e pelo painel.
// Quando o banco (Supabase) estiver ligado, o que for salvo no painel
// em "Cardápio e taxas" substitui estes valores automaticamente.
// =====================================================================
window.BATISTUTA_PADRAO = {
  lojaAberta: true,
  avulsos: [
    {id:'bq',  n:'Bolinha de queijo',               p:1.6, t:'frito',  ativo:true},
    {id:'cf',  n:'Coxinha de frango',               p:1.6, t:'frito',  ativo:true},
    {id:'cc',  n:'Coxinha de carne',                p:1.6, t:'frito',  ativo:true},
    {id:'kb',  n:'Kibe',                            p:1.6, t:'frito',  ativo:true},
    {id:'rpq', n:'Risole de presunto e queijo',     p:1.6, t:'frito',  ativo:true},
    {id:'rm',  n:'Risole de milho',                 p:1.6, t:'frito',  ativo:true},
    {id:'rp',  n:'Risole de palmito',               p:1.6, t:'frito',  ativo:true},
    {id:'ef',  n:'Empada de frango',                p:1.8, t:'assado', ativo:true},
    {id:'ep',  n:'Empada de palmito',               p:1.8, t:'assado', ativo:true},
    {id:'ec',  n:'Esfirra de carne',                p:1.8, t:'assado', ativo:true},
    {id:'efr', n:'Esfirra de frango',               p:1.8, t:'assado', ativo:true},
    {id:'enc', n:'Enroladinho de calabresa',        p:1.8, t:'assado', ativo:true},
    {id:'enpq',n:'Enroladinho de presunto e queijo',p:1.8, t:'assado', ativo:true}
  ],
  // preço da unidade usado para calcular as bandejas congeladas
  unidadeBandeja: {frito:1.6, assado:1.8},
  bandejas: [
    {id:'zbq',  n:'Bolinha de queijo',               u:15, t:'frito',  ativo:true},
    {id:'zcc',  n:'Coxinha de carne',                u:15, t:'frito',  ativo:true},
    {id:'zcf',  n:'Coxinha de frango',               u:15, t:'frito',  ativo:true},
    {id:'zef',  n:'Empada de frango',                u:12, t:'assado', ativo:true},
    {id:'zep',  n:'Empada de palmito',               u:12, t:'assado', ativo:true},
    {id:'zec',  n:'Esfirra de carne',                u:9,  t:'assado', ativo:true},
    {id:'zenc', n:'Enroladinho de calabresa',        u:10, t:'assado', ativo:true},
    {id:'zenpq',n:'Enroladinho de presunto e queijo',u:10, t:'assado', ativo:true},
    {id:'zkb',  n:'Kibe',                            u:12, t:'frito',  ativo:true},
    {id:'zrpq', n:'Risole de presunto e queijo',     u:12, t:'frito',  ativo:true},
    {id:'zrm',  n:'Risole de milho',                 u:12, t:'frito',  ativo:true},
    {id:'zrp',  n:'Risole de palmito',               u:12, t:'frito',  ativo:true}
  ],
  combos: {
    frito:  {25:38.99, 50:73.99, 60:87.99, 80:115.99, 100:140.99},
    assado: {25:43.99, 50:83.99, 60:99.99, 80:129.99, 100:159.99}
  },
  taxas: {
    faixas: [[2,8],[4,10],[6,12],[8,14]],  // [até km, R$]; acima da última: a combinar
    zona: {val:15, nomes:['maraca','montana','padre nobrega'], center:{lat:-22.160,lng:-50.012}, raio:3}
  }
};
