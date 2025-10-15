// Dados do produto
const imagens =  [ 'img/racao-gato-1.jpg', 'img/racao-gato-2.jpg', 'img/racao-gato-3.jpg', 'img/brinquedo-1.jpg', 'img/brinquedo-2.jpg', 'img/brinquedo-3.jpg', 'img/comedouro-1.jpg', 'img/comedouro-2.jpg', 'img/comedouro-3.jpg' ];
const nomeImagens =  [ 'Ração Liva', 'Ração Gran Plus', 'Ração Golden', 'Arranhador Chalesco', 'Arranhador De Chão', 'Arranhador De Pelucia', 'Comedouro Duplo', 'Comedouro Elevado', 'Comedouro Cerâmica' ];
const Valor =  [ 139.00, 163.00, 150.00, 87.00, 45.00, 180.00, 89.00, 45.00, 39.00 ]; // Valores em número para facilitar cálculos
const containerDeServicos = document.getElementById('grid-produtos');

// Criação do HTML para os produtos
function criarHtmlParaServicos(lista) {
    let htmlParaInserir = "";
    for (let i = 0; i < lista.length; i++) {
        htmlParaInserir += `
            <ul class="produto-card">
                <img src="${lista[i]}">
                <h3>${nomeImagens[i]}</h3>
                <h4>R$ ${Valor[i].toFixed(2)}</h4>
                <button onclick="adicionarProduto('${nomeImagens[i]}', ${Valor[i]}, 1)" class="botao">Adicionar ao Carrinho</button>
            </ul>
        `;
    }
    return htmlParaInserir;
}

containerDeServicos.innerHTML = criarHtmlParaServicos(imagens);

// Carrinho
let carrinho = {};

// Cria o elemento de notificação (uma vez)
const notificacao = document.createElement('div');
notificacao.id = 'notificacao-carrinho';
document.body.appendChild(notificacao);

// Função para mostrar a notificação
function mostrarNotificacao(mensagem) {
  notificacao.textContent = mensagem;
  notificacao.classList.add('show');

  // Após 3 segundos, some a notificação
  setTimeout(() => {
    notificacao.classList.remove('show');
  }, 3000);
}

// Atualize sua função de adicionar produto para mostrar a notificação:
function adicionarProduto(nome, preco, quantidade = 1) {
  if (carrinho[nome]) {
    carrinho[nome].quantidade += quantidade;
  } else {
    carrinho[nome] = { preco: preco, quantidade: quantidade };
  }
  console.log(`Produto "${nome}" adicionado ao carrinho. Quantidade: ${carrinho[nome].quantidade}`);
  console.log(carrinho);

  // Mostrar notificação
  mostrarNotificacao(`${nome} - adicionado ao carrinho!`);
}

// Função para calcular o total do carrinho
function calcularTotal() {
  let total = 0;
  for (let produto in carrinho) {
    total += carrinho[produto].preco * carrinho[produto].quantidade;
  }
  return total.toFixed(2);
}

function consultarCarrinho() {
  const conteudo = document.getElementById('dialog-mensagem');
  
  // Limpando o conteúdo anterior do modal
  conteudo.innerHTML = '';

  // Verifica se o carrinho está vazio
  if (Object.keys(carrinho).length === 0) {
    conteudo.innerHTML = '<p>Seu carrinho está vazio.</p>';
  } else {
    // Cria um container para os itens do carrinho
    const containerCarrinho = document.createElement('div');
    containerCarrinho.classList.add('carrinho-container');

    for (let produto in carrinho) {
      const { quantidade, preco } = carrinho[produto];
      const totalItem = (quantidade * preco).toFixed(2).replace('.', ',');

      // Criando a div do item do carrinho
      const itemDiv = document.createElement('div');
      itemDiv.classList.add('item-carrinho');

      // Título do produto
      const titulo = document.createElement('h4');
      titulo.textContent = produto;

      // Linha de detalhes: quantidade e preço
      const detalhes = document.createElement('div');
      detalhes.classList.add('item-detalhes');

      const spanQtd = document.createElement('span');
      spanQtd.textContent = `Quantidade: ${quantidade}`;

      const spanPreco = document.createElement('span');
      spanPreco.classList.add('preco-item');
      spanPreco.textContent = `R$ ${totalItem}`;

      // Monta a estrutura
      detalhes.appendChild(spanQtd);
      detalhes.appendChild(spanPreco);

      itemDiv.appendChild(titulo);
      itemDiv.appendChild(detalhes);

      containerCarrinho.appendChild(itemDiv);
    }

    // Adiciona o total geral
    const totalGeral = document.createElement('p');
    totalGeral.classList.add('total-carrinho');
    totalGeral.textContent = `Total: R$ ${calcularTotal().replace('.', ',')}`;

    conteudo.appendChild(containerCarrinho);
    conteudo.appendChild(totalGeral);
  }
}

function atualizarContadorCarrinho() {
  const contador = document.getElementById('contador-carrinho');
  let totalItens = 0;

  for (let produto in carrinho) {
    totalItens += carrinho[produto].quantidade;
  }

  contador.textContent = totalItens;

  if (totalItens === 0) {
    contador.style.display = 'none';
  } else {
    contador.style.display = 'inline-block';
  }
}

// Chame essa função sempre que o carrinho mudar, por exemplo dentro de adicionarProduto:
function adicionarProduto(nome, preco, quantidade = 1) {
  if (carrinho[nome]) {
    carrinho[nome].quantidade += quantidade;
  } else {
    carrinho[nome] = { preco: preco, quantidade: quantidade };
  }
  mostrarNotificacao(`Produto "${nome}" adicionado ao carrinho!`);

  atualizarContadorCarrinho();
}

// Também chame no carregamento da página para manter o contador correto
window.addEventListener('DOMContentLoaded', atualizarContadorCarrinho);


// Selecionando os elementos do diálogo
const botaoAbrirDialog = document.getElementById('btn-consultaCarrinho');
const dialog = document.getElementById('feedback-dialog');
const botaoFecharDialog = document.getElementById('btn-fechar');

// Abre o diálogo
if (botaoAbrirDialog) {
  botaoAbrirDialog.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.showModal();
    consultarCarrinho(); // Chama a função para preencher o conteúdo do modal
  });
}

// Fecha o diálogo pelo botão 'X'
if (botaoFecharDialog) {
  botaoFecharDialog.addEventListener('click', (event) => {
    event.preventDefault();
    dialog.close();
  });
}

// Fecha o diálogo ao clicar fora dele (no backdrop)
if (dialog) {
  dialog.addEventListener('click', (event) => {
    event.preventDefault();
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

