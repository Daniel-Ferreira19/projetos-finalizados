let pista = document.getElementById("qtd-pista");
let Cadeirasuperior = document.getElementById("qtd-superior");
let Cadeirainferior = document.getElementById("qtd-inferior");

 let totaldeIngresso = 0;

 
function comprar () {
let tipodeingresso = document.getElementById("tipo-ingresso").value;
  let quantidade = parseInt(document.getElementById("qtd").value);
    
  let quantidadeDePista = parseInt(pista.textContent)
let quantidadeDeSuperior = parseInt(Cadeirasuperior.textContent)
let quantidadeDeInferior = parseInt(Cadeirainferior.textContent)


    if(tipodeingresso == 'pista') {

      if(quantidade > quantidadeDePista){
         alert("Ingressos indisponíveis")
      }else { 
      totaldeIngresso = quantidadeDePista - quantidade;
      pista.textContent = totaldeIngresso; 
      alert("Compra realizada");
      }
      

    }else if (tipodeingresso == 'superior') {

      if(quantidade > quantidadeDeSuperior) {
         alert("Ingressos indisponíveis") 
 } else {
      totaldeIngresso = quantidadeDeSuperior - quantidade;
      Cadeirasuperior.textContent = totaldeIngresso;
      alert("Compra realizada");
      }
 }else if(tipodeingresso == 'inferior') {

      if(quantidade > quantidadeDeInferior){
       alert("Ingressos indisponíveis") 
}else {
      totaldeIngresso = quantidadeDeInferior - quantidade;
      Cadeirainferior.textContent = totaldeIngresso;
      alert("Compra realizada");
}
}  
     }
  
   