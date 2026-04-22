// const nome = prompt('Qual o seu nome?')

// alert('É um grande prazer te conhecer ' + nome)

// console.log(nome);

var n1 = Number(prompt('digite um numero:'))
var n2 = Number(prompt('digite um numero:'))
//******* Number.parseFloat; PARA NUMERO DECIMAL
//*******Number.parseInt; PARA NUMERO INTEIRO
//****** OU DA FORMA ABREVIADA SO USANDO Number QUE TERA A MESMA FUNCIONALIDADE DAS DUAS
var resultado = n1 + n2
var soma = alert('resultado da soma foi ' + resultado)

/*
var soma = alert('resultado da soma foi ' + resultado.toString())
var soma = alert('resultado da soma foi ' + String(resultado))
********PARA MUDAR PARA STRING HÁ ESSAS DUAS FORMAS
*/ 


var nome = 'Bruno'
var idade = 18
var nota = 9.5

console.log('O aluno ' + nome + ' com ' + idade + ' anos, tirou ' + nota + ' de nota');

console.log(`O aluno ${nome} com ${idade} anos tirou ${nota} de nota`);