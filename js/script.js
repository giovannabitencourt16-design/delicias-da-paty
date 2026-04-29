// ==========================
// CONFIG
// ==========================
const TAXA_ENTREGA = 5;

// ==========================
// ADICIONAR COM QUANTIDADE (DO INDEX)
// ==========================
function adicionarComQtd(nome, preco, inputId) {
  const quantidade = parseFloat(document.getElementById(inputId).value);

  if (isNaN(quantidade) || quantidade <= 0) {
    alert("Quantidade inválida!");
    return;
  }

  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

  let existente = carrinho.find(item => item.nome === nome);

  if (existente) {
    existente.quantidade += quantidade;
    existente.preco = existente.quantidade * existente.precoUnitario;
  } else {
    carrinho.push({
      nome,
      quantidade,
      precoUnitario: preco,
      preco: preco * quantidade,
      unidade: "kg"
    });
  }

  localStorage.setItem('carrinho', JSON.stringify(carrinho));

  let aviso = document.getElementById("aviso-carrinho");
  if (aviso) aviso.innerText = "Adicionado ao carrinho!";


  localStorage.setItem('carrinho', JSON.stringify(carrinho));

  document.getElementById("aviso-carrinho").innerText = "Adicionado ao carrinho!";
}

// ==========================
// CARREGAR CARRINHO
// ==========================
function carregarCarrinho() {
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  let lista = document.getElementById("lista");
  let total = 0;

  if (!lista) return;

  lista.innerHTML = "";

  carrinho.forEach((item, index) => {
    total += item.preco;

    lista.innerHTML += `
      <li>
        ${item.nome} (${item.quantidade}kg) - R$ ${item.preco.toFixed(2)}
        <button onclick="remover(${index})">X</button>
      </li>
    `;
  });

  document.getElementById("total").innerText = total.toFixed(2);
}

// ==========================
// REMOVER ITEM
// ==========================
function remover(index) {
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

  carrinho.splice(index, 1);

  localStorage.setItem('carrinho', JSON.stringify(carrinho));

  carregarCarrinho();
}

// ==========================
// FINALIZAR PEDIDO (WHATS)
// ==========================
function finalizar() {
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  let tipoEntrega = document.getElementById("entrega").value;
  let endereco = document.getElementById("endereco").value;

  let total = 0;
  let mensagem = "Pedido:\n";

  carrinho.forEach(item => {
    mensagem += `- ${item.nome} (${item.quantidade}kg) R$ ${item.preco.toFixed(2)}\n`;
    total += item.preco;
  });

  if (tipoEntrega === "entrega") {
    total += TAXA_ENTREGA;
    mensagem += `\nEntrega: R$ ${TAXA_ENTREGA.toFixed(2)}`;
    mensagem += `\nEndereço: ${endereco}`;
  }

  mensagem += `\n\nTotal: R$ ${total.toFixed(2)}`;

  let telefone = "5511999999999"; // ⚠️ coloca seu número aqui
  let url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

  window.open(url, "_blank");
}
