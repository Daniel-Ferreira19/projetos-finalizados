function sortear () {
    let quantidade = parseInt(document.getElementById('quantidade').value);
let de = parseInt(document.getElementById('de').value);
let ate = parseInt(document.getElementById('ate').value);

let sorteados = [];
let numero;

for( let i = 0; i < quantidade; i++) {
  numero = obtenumeroaleatorio(de, ate);

  while( sorteados.includes(numero)) {
    numero = obtenumeroaleatorio(de, ate);
  }
  sorteados.push(numero);

}

let resultado = document.getElementById('resultado');
resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados} </label>`;
alterastatusdobutao();
}

function obtenumeroaleatorio (min, max) {
 return Math.floor(Math.random() * (max - min + 1)) + min;

}

function alterastatusdobutao() {
let butao = document.getElementById('btn-reiniciar');
if (butao.classList.contains('container__botao-desabilitado')) {
    butao.classList.remove('container__botao-desabilitado');
    butao.classList.add('container__botao');
}else {
    butao.classList.remove('container__botao');
    butao.classList.add('container__botao-desabilitado');
}

}
function reiniciar () {
    document.getElementById('quantidade').value ='';
    document.getElementById('de').value = '';
    document.getElementById('ate').value = '';
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
    alterastatusdobutao();
}