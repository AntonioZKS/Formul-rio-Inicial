const nomeInput = document.getElementById('nome');
const pedidoInput = document.getElementById('pedido');
const kitSelect = document.getElementById('kit');
const btnCadastrar = document.getElementById('btnCadastrar');
const mensagem = document.getElementById('mensagem');
const galeria = document.getElementById('galeria');
const limiteSpan = document.getElementById('limite');
const contador = document.getElementById('contador');
const imagensContainer = document.getElementById('imagens');
const enviarButton = document.getElementById('enviar');

let limiteSelecionado = 0;
let selecionadas = new Set();
const totalImagens = 12;

function atualizarContador() {
    contador.textContent = `${selecionadas.size} selecionadas`;
    limiteSpan.textContent = limiteSelecionado;
    enviarButton.disabled = selecionadas.size === 0;
}

function criarGaleria() {
    imagensContainer.innerHTML = '';
    for (let i = 1; i <= totalImagens; i += 1) {
        const item = document.createElement('div');
        item.className = 'imagem-item';
        item.dataset.index = i;
        item.innerHTML = `<span>${i}</span>`;

        item.addEventListener('click', () => {
            const index = item.dataset.index;
            if (item.classList.contains('selected')) {
                item.classList.remove('selected');
                selecionadas.delete(index);
                mensagem.textContent = '';
            } else if (selecionadas.size < limiteSelecionado) {
                item.classList.add('selected');
                selecionadas.add(index);
                mensagem.textContent = '';
            } else {
                mensagem.textContent = `Você só pode selecionar até ${limiteSelecionado} imagens.`;
            }
            atualizarContador();
        });

        imagensContainer.appendChild(item);
    }
}

function resetarSelecao() {
    selecionadas.clear();
    atualizarContador();
    const itens = imagensContainer.querySelectorAll('.imagem-item');
    itens.forEach((item) => item.classList.remove('selected'));
}

btnCadastrar.addEventListener('click', () => {
    const nome = nomeInput.value.trim();
    const pedido = pedidoInput.value.trim();
    const kit = kitSelect.value;

    if (!nome || !pedido || !kit) {
        mensagem.textContent = 'Preencha seu nome, o ID do pedido e selecione o kit de imagens.';
        return;
    }

    limiteSelecionado = Number(kit);
    mensagem.textContent = `Cadastro realizado! Você pode selecionar até ${limiteSelecionado} imagens.`;
    galeria.classList.remove('hidden');
    criarGaleria();
    resetarSelecao();
});

enviarButton.addEventListener('click', () => {
    if (selecionadas.size === 0) {
        mensagem.textContent = 'Selecione pelo menos 1 imagem antes de confirmar.';
        return;
    }

    mensagem.textContent = `Você confirmou ${selecionadas.size} imagens. Pedido ${pedidoInput.value} registrado com sucesso!`;
});

kitSelect.addEventListener('change', () => {
    if (!galeria.classList.contains('hidden')) {
        const kit = kitSelect.value;
        limiteSelecionado = kit ? Number(kit) : 0;
        limiteSpan.textContent = limiteSelecionado;
        resetarSelecao();
    }
});

window.addEventListener('DOMContentLoaded', () => {
    atualizarContador();
});
