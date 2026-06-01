let params = new URLSearchParams(window.location.search)
let nome = params.get("nome")
let kit = Number(params.get("kit"))
let pedido = params.get("pedido")

document.getElementById("saudacao").textContent = "Olá, " + nome + "!"
document.getElementById("instrucao").textContent = "Escolha " + kit + " artes do nosso catálogo."

let galeria = document.getElementById("galeria")
let selecionadas = []

artes.forEach(function(arte) {
    let div = document.createElement("div")
    div.className = "imagem-item"
    div.innerHTML = '<img src="' + arte.img + '" alt="' + arte.nome + '"><p>' + arte.nome + '</p>'

    div.addEventListener("click", function() {
        if (div.classList.contains("selected")) {
            div.classList.remove("selected")
            selecionadas = selecionadas.filter(function(a) { return a !== arte.nome })
        } else {
            if (selecionadas.length >= kit) {
                alert("Você já escolheu " + kit + " artes!")
                return
            }
            div.classList.add("selected")
            selecionadas.push(arte.nome)
        }

        document.getElementById("instrucao").textContent = selecionadas.length + " de " + kit + " artes escolhidas."
    })

    galeria.appendChild(div)
})
document.getElementById("btnConfirmar").addEventListener("click", function() {
    if (selecionadas.length < kit) {
        alert("Você precisa escolher " + kit + " artes antes de confirmar!")
        return
    }

  let mensagem = "Olá! Sou " + nome + "%0APedido Shopee: " + pedido + "%0A%0AArtes escolhidas:%0A%0A"
    
    selecionadas.forEach(function(arte, index) {
        mensagem += (index + 1) + ". " + arte + "%0A"
    })

    window.open("https://wa.me/5518998161891?text=" + mensagem)
})