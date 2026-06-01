document.getElementById('btnCadastrar').addEventListener('click', function() {
   let nome = document.getElementById('nome').value.trim()
   let pedido = document.getElementById('pedido').value.trim();
   let kit = document.getElementById('kit').value.trim();
   let mensagem = document.getElementById('mensagem');


   if (nome === '') {
         mensagem.textContent = 'Digite Seu nome aqui Animal.';
    } else if (pedido === '') {
       mensagem.textContent = 'Digite Seu pedido aqui Animal.';
    } else if (kit === '') {
         mensagem.textContent= 'Escolha um kit, por favor.';
    } else {
       window.location.href = "catalogo.html?nome=" + nome + "&kit=" + kit + "&pedido=" + pedido
    }
  
});