let listadeNome = [];
let nomeDoConcorrente;
let amigosincluidos =document.getElementById("lista-amigos");

function adicionar() {
 nomeDoConcorrente = document.getElementById("nome-amigo").value
 document.getElementById("nome-amigo").value = '';
  if(nomeDoConcorrente == '') {
  alert('campo esta vazio');
  return; }
if(listadeNome.includes(nomeDoConcorrente)) {
alert('Esse ' + nomeDoConcorrente +  ' já foi adicionado');
document.getElementById("nome-amigo").value = '';
return;
}else{
listadeNome.push(nomeDoConcorrente);
amigosincluidos.innerHTML = listadeNome.join("<br>");
       }
}
 function sortear() {
   if(listadeNome.length < 2) {
       alert('precisa de pelo menos 2 amigos para sortear');
       return;
   }
let listaSorteio = document.getElementById("lista-sorteio");
listaSorteio.innerHTML = "";
for (let i = 0; i < listadeNome.length; i++){
   if(i == listadeNome.length - 1){
       listaSorteio.innerHTML += listadeNome[i] + " --> " + listadeNome[0] + "<br>";
    
 }else {
       listaSorteio.innerHTML += listadeNome[i] + " --> " + listadeNome[i + 1] + "<br>";
       }
                                             }
 }
 function reiniciar() {

 listadeNome = [];

 document.getElementById('lista-amigos').innerHTML = '';
  document.getElementById("lista-sorteio").innerHTML = '';

document.getElementById("nome-amigo").value = "";
 }