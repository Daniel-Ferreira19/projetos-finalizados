let totalGeral = 0;


function adicionar() {

let produto = (document.getElementById('produto').value);
let quantidade = parseInt(document.getElementById('quantidade').value)
let partes = produto.split('-')// separ o ífen, fromando deois texto 
let precotexto = partes[1];
precotexto = parseInt(precotexto.replace('R$' , ''));// separa uma parte menor do texto

let subTotal = precotexto * quantidade;
let carrinho = document.getElementById('lista-produtos')
carrinho.innerHTML += quantidade + 'x' +produto + '<br>';

totalGeral += subTotal
let total = document.getElementById("valor-total");
total.innerHTML = totalGeral;

}

function limpar () {
  let listadeProdutos = document.getElementById("lista-produtos");
  listadeProdutos.innerHTML = '';
 totalGeral = 0;
 let total = document.getElementById("valor-total");
 total.textContent = 'R$' + 0;
}


