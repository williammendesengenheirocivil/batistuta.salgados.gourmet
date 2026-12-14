# Sistema de pedidos Batistuta — etapa 1 (Firebase)

## O que tem aqui

| Arquivo | Para que serve |
|---|---|
| `index.html` | O site que o cliente usa. Agora também grava o pedido no banco e lê o cardápio salvo no painel. |
| `painel.html` | O painel da loja: pedidos em tempo real, situação, comanda impressa, cardápio e taxas, loja aberta/fechada. |
| `config.js` | Onde ficam os dados do projeto Firebase. Vazio = painel em modo demonstração. |
| `dados.js` | Cardápio padrão (usado até a loja salvar o cardápio pelo painel). |
| `firestore.rules` | Regras de segurança do banco. Cola-se uma vez no console do Firebase. |

O painel fica em `https://SEU-SITE/painel.html`. Ele não aparece em nenhum link do site.

## Como ligar o Firebase (uma vez só, cerca de 15 minutos)

1. **Criar o projeto**
   - Entre em console.firebase.google.com com a sua conta e clique em **Adicionar projeto**. Nome: `batistuta`. O Google Analytics pode ficar desligado.
2. **Criar o banco (Firestore)**
   - Menu **Criação > Firestore Database > Criar banco de dados**.
   - Local: **southamerica-east1 (São Paulo)**. Comece no **modo de produção**.
3. **Colar as regras de segurança**
   - No Firestore, abra a aba **Regras**, apague o que estiver lá, cole todo o conteúdo do arquivo `firestore.rules` e clique em **Publicar**.
4. **Ligar o login com Google (Gmail)**
   - Menu **Criação > Authentication > Vamos começar** > aba **Método de login** > **Google** > ative, escolha o e-mail de suporte e salve.
   - Na mesma aba, ative também **E-mail/senha** se alguém da equipe não tiver Gmail. Para essas pessoas, crie o login em **Usuários > Adicionar usuário**.
   - Aba **Configurações > Domínios autorizados > Adicionar domínio**: coloque o endereço do site, sem `https://` (ex.: `batistuta-site.vercel.app` e, se tiver, `batistutasalgados.com.br`). Sem isso, o botão do Google não funciona.
5. **Equipe**: não precisa fazer nada no console.
   - **taniamarcia.mendes15@gmail.com** e **williammendes.engenheirocivil@gmail.com** já são **administradores fixos** (está escrito no `firestore.rules` e no `painel.html`). Eles entram com o Google e veem a tela **Equipe** no menu.
   - Pela tela **Equipe**, eles cadastram o Gmail de cada atendente (função *Atendente*) ou de outro administrador. Quem não estiver na lista vê o aviso "não está cadastrado na equipe" e não acessa nada.
   - Atendente: vê pedidos e edita o cardápio. Administrador: tudo isso e também inclui/remove pessoas.
   - Para trocar os administradores fixos, altere o e-mail nos dois arquivos (`firestore.rules`, lista `in [...]`, e `painel.html`, `const ADMINS`) e publique as regras de novo.
6. **Copiar os dados do projeto para o `config.js`**
   - Clique na engrenagem > **Configurações do projeto** > em "Seus apps", clique no ícone **</>** (Web), dê o nome `site` e registre (não precisa marcar Hosting).
   - Na tela "Adicionar o SDK do Firebase", escolha **Config** e copie `apiKey`, `authDomain` e `projectId` para o `config.js`.
7. **Subir os arquivos** no GitHub (Add file → Upload files → Commit changes): `index.html`, `painel.html`, `config.js`, `dados.js`, `sw.js`, `manifest.webmanifest`, `painel.webmanifest`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`.
8. **Primeiro acesso**
   - Abra `painel.html` e toque em **Entrar com Google**, escolhendo um Gmail cadastrado no passo 5.
   - Vá em **Cardápio e taxas** e clique em **Salvar alterações** uma vez, para gravar o cardápio no banco.
   - Faça um pedido de teste pelo site e veja se ele aparece no painel com o aviso sonoro.

## Uso no dia a dia

- **Pedido novo**: toca um aviso e aparece em "Novos" com borda dourada. Toque no cartão para ver tudo.
- **Confirmar**: muda a situação e já abre a impressão da comanda.
- Depois: **Produzir → Saiu / pronto → Entregue**. "Cancelar" pede um segundo toque.
- **Loja aberta / fechada**: o botão no alto do painel. Fechada, o site mostra um aviso e não aceita pedidos.
- **Esgotado**: em "Cardápio e taxas", toque em "Disponível" para virar "Esgotado". O sabor some do site.
- O pedido continua indo também pelo WhatsApp, como hoje.
- **Nova atendente com Gmail**: a administradora abre **Equipe**, digita o Gmail e o nome e toca em **Dar acesso**. **Para tirar o acesso**, toca em **Remover** duas vezes.

## App no celular

O site e o painel podem ser instalados como aplicativo, sem passar pela Play Store ou App Store.
- **Android (Chrome):** abra o site ou `.../painel.html` e toque em **📲 Instalar** (ou menu ⋮ > **Instalar app**).
- **iPhone (Safari):** botão **Compartilhar** (quadrado com seta ↑) > **Adicionar à Tela de Início**.
- O app do painel se chama **Painel**; o dos clientes, **Batistuta**. Eles se atualizam sozinhos quando os arquivos mudam no GitHub.
- No painel, deixe marcado **Manter tela acesa** no celular da loja: assim o aviso sonoro de pedido novo toca mesmo sem mexer no aparelho (o app precisa ficar aberto).

## Forma de pagamento

No último passo do pedido o cliente escolhe **Pix, Dinheiro, Cartão de crédito ou Cartão de débito** (no dinheiro, informa o troco). A escolha aparece na mensagem do WhatsApp, no cartão do pedido, no detalhe e na comanda. No Pix, o site avisa que a chave será enviada pelo WhatsApp ao confirmar.

## Conferência do valor do pedido

O preço é calculado no celular do cliente. Por isso o painel refaz a conta pelo cardápio salvo em todo pedido **Novo** ou **Confirmado**.
- Se algo não bate (preço de um item, sabores do combo, taxa fora das faixas, subtotal ou total), o cartão mostra **⚠ Conferir valor**.
- No detalhe aparece o que está diferente e quanto o pedido daria pelo cardápio.
- A comanda sai com a linha **\*\*\* CONFERIR VALOR COM A LOJA \*\*\***, para o entregador não cobrar errado.
- Se você mudar um preço no painel, os pedidos feitos antes da mudança também aparecem com o aviso, porque a conta é feita pelo cardápio de agora.

## Proteção contra pedidos falsos

São duas camadas.

**1. Regras do banco (`firestore.rules`)**: o pedido só é gravado se cada campo estiver no formato do site (código, dia, horário, telefone, limites de tamanho e de valor, situação "novo", sem histórico). Basta publicar o arquivo de novo em **Firestore Database > Regras > Publicar**. Um pedido acima de R$ 10.000 é recusado pelo banco (continua indo pelo WhatsApp).

**2. App Check com reCAPTCHA v3** (opcional, recomendado): o banco passa a atender só o site e o painel verdadeiros, e não programas que tentem gravar pedidos direto. É de graça.
1. Crie a chave do reCAPTCHA em https://www.google.com/recaptcha/admin/create: tipo **Baseada em pontuação (v3)**, domínio do site sem `https://` (ex.: `batistuta-site.vercel.app`). Guarde a **chave do site** e a **chave secreta**.
2. No Firebase: **Criação > App Check > Apps** > app da Web **site** > **reCAPTCHA** > cole a **chave secreta** > **Salvar**.
3. Em **Configurações do projeto > Seus apps**, copie o `appId` para o `config.js` e cole a **chave do site** em `appCheckKey`.
4. Suba `config.js`, `index.html` e `painel.html` no GitHub. Use o site e o painel normalmente por 2 ou 3 dias.
5. Em **App Check > APIs > Cloud Firestore**, confira se quase todas as solicitações aparecem como **verificadas**. Só então clique em **Aplicar**.
   - Se clicar em **Aplicar** antes do passo 4, o site e o painel deixam de gravar e de ler o banco. Para voltar atrás, clique em **Desaplicar**.
   - Com o App Check ligado, aparece um pequeno selo do reCAPTCHA no canto do site.

## Cuidados

- O som só toca depois do primeiro clique na página (regra dos navegadores). Deixe o painel aberto numa aba.
- O plano gratuito (Spark) do Firebase atende com folga uma loja deste tamanho: 50 mil leituras e 20 mil gravações por dia no banco.
- A impressão usa a janela de impressão do navegador. Na impressora térmica, escolha papel de 80 mm e margens mínimas.
