let carrinho = []
let produtos = []
let produtoAtual = null

function gerarProdutos() {

  let id = 1

  function criar(cat, preco, nome) {
    for (let i = 1; i <= 10; i++) {
      produtos.push({
        id: id,
        nome: nome + " " + i,
        preco: preco instanceof Array ? preco[i-1] : preco,
        cat: cat,
        imgs: [
          "https://images.unsplash.com/photo-1604908176997-4312b6f8c06f?" + id,
          "https://images.unsplash.com/photo-1601050690597-df0568f70950?" + id,
          "https://images.unsplash.com/photo-1617196038435-0c1b1b845a70?" + id
        ]
      })
      id++
    }
  }

  criar("pequena", 50, "Tábua Pequena")
  criar("media", 150, "Tábua Média")
  criar("grande", [200,220,240,260,280,300,210,230,250,270], "Tábua Grande")
  criar("especial", 350, "Tábua Especial")
}

function render(cat = "todas") {

  let div = document.getElementById("produtos")
  div.innerHTML = ""

  let categorias = ["pequena","media","grande","especial"]

  categorias.forEach(c => {

    if (cat !== "todas" && cat !== c) return

    let lista = produtos.filter(p => p.cat === c)

    if (cat === "todas") {
      div.innerHTML += `<div class="categoria"><h2>${c.toUpperCase()}</h2><div class="linha-horizontal">`
    } else {
      div.innerHTML += `<div class="categoria"><h2>${c.toUpperCase()}</h2><div class="grid">`
    }

    lista.forEach(p => {
      div.innerHTML += `
        <div class="card" onclick="verProduto(${p.id})">
          <img src="${p.imgs[0]}">
          <h3>${p.nome}</h3>
          <p>R$ ${p.preco}</p>
        </div>
      `
    })

    div.innerHTML += `</div></div>`
  })
}

function verProduto(id) {

  produtoAtual = produtos.find(p => p.id === id)

  let div = document.getElementById("produtos")

  div.innerHTML = `
    <div class="detalhe">

      <div class="fotos">
        <img src="${produtoAtual.imgs[0]}">
        <img src="${produtoAtual.imgs[1]}">
        <img src="${produtoAtual.imgs[2]}">
      </div>

      <div class="info">
        <h2>${produtoAtual.nome}</h2>
        <p>R$ ${produtoAtual.preco}</p>
        <button onclick="addCarrinho('${produtoAtual.nome}',${produtoAtual.preco})">
          Adicionar ao carrinho
        </button>
      </div>

    </div>
  `
}

function filtrar(cat) {

  document.querySelectorAll(".filtro button").forEach(b => {
    b.classList.remove("ativo")
  })

  if (event && event.target) {
    event.target.classList.add("ativo")
  }

  render(cat)
}

function trocarAba(id) {
  document.querySelectorAll(".aba").forEach(a => a.classList.remove("ativa"))
  document.getElementById(id).classList.add("ativa")
}

function addCarrinho(nome, preco) {
  carrinho.push({nome, preco})
  atualizarCarrinho()
}

function atualizarCarrinho() {

  document.getElementById("qtd").innerText = carrinho.length

  let lista = document.getElementById("lista")
  lista.innerHTML = ""

  let total = 0

  carrinho.forEach(item => {
    let li = document.createElement("li")
    li.innerText = item.nome + " - R$ " + item.preco
    lista.appendChild(li)
    total += item.preco
  })

  document.getElementById("total").innerText = total
}

function abrirCarrinho() {
  let box = document.getElementById("carrinhoBox")
  box.style.display = box.style.display === "block" ? "none" : "block"
}

function finalizar() {

  let numero = "5599999999999"
  let mensagem = "Pedido:%0A"

  carrinho.forEach(item => {
    mensagem += item.nome + " - R$ " + item.preco + "%0A"
  })

  window.open("https://wa.me/" + numero + "?text=" + mensagem)
}

gerarProdutos()
render()