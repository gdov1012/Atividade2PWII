
/*pegou o ano*/
const anoAtual = new Date().getFullYear();

/*solicitou o ano ao usuario*/
const anoNascimento = prompt("Digite o ano de seu nascimento!");

/*verificação*/
if(isNaN(anoNascimento)){
    alert("Digite um número válido!!");
}else if(anoNascimento < 1920 || anoNascimento > anoAtual){
    alert("O ano inserido não está no intervalo permitido!")
}else {
    const idade = anoAtual - parseInt(anoNascimento);
    alert("Você tem " +idade+ " anos!");
}