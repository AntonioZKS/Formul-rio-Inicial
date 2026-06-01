const fs = require('fs')
const path = require('path')

const pastaBase = './img/catalogo-img'
const saida = './js/artes.js'

let artes = []

let temas = fs.readdirSync(pastaBase)

temas.forEach(function(tema) {
    let pastaTema = path.join(pastaBase, tema)

    if (!fs.statSync(pastaTema).isDirectory()) return

    let arquivos = fs.readdirSync(pastaTema)

    arquivos.forEach(function(arquivo) {
        if (!arquivo.match(/\.(png|jpg|jpeg)$/i)) return

        let nome = path.parse(arquivo).name
        let letra = tema.charAt(0).toUpperCase()
        let imgPath = 'img/catalogo-img/' + tema + '/' + arquivo

        artes.push({
            nome: nome,
            tema: tema,
            letra: letra,
            img: imgPath
        })
    })
})

let conteudo = 'let artes = ' + JSON.stringify(artes, null, 4)
fs.writeFileSync(saida, conteudo)

console.log('Gerado com sucesso! ' + artes.length + ' artes encontradas.')