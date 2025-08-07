/*solicitou o ano ao usuario*/
const number = prompt("Digite um número:");

/*verificação*/
if(isNaN(number)){
    alert("Digite um número válido!!");
}else if(number % 2 === 0) {
    alert(number+ " é par!");
}else{
    alert(number+ " é ímpar!");
}