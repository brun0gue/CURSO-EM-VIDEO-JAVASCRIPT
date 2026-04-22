/*
*******************EXEMPLO 1

function parOuImpar(j) {
    if(j % 2 == 0){
        return 'par'
    }else{
        return 'impar'
    }
}

let resultado = parOuImpar(5213950)

console.log(resultado);

*/
/*
******** EXEMPLO 2

function somar(n1, n2){
    return n1 - n2
}

**************EXEMPLO MAIS SIMPLES

let n1 = 243542
let n2 = 242373
let resultado = somar(n1, n2);

console.log(`A subtração de ${n1} - ${n2} é igual a ${resultado}`);

function somar(n1, n2){
    return n1 + n2;
}

let resultado = somar(32, 23)

console.log(`O resultado da soma é ${resultado}`);

*/

/*
******* EXEMPLO DE UMA FUNCTION NUMA VARIAVEL E RETORNAR O PARAMETRO ATRAVEZ DA PROPRIA VARIAVEL EM VEZ DA AÇAO DA FUNCTION
let a = function multiplicar(x){
    return x * 2
}

console.log(a(7));

*/

/*
****** EXEMPLO FATORIAL, É O JEITO TRADICIONAL

function fatorial(m){
    let fat = 1
    for(c = m; c > 1; c--){
        fat *= c
    }
    return fat
}

console.log(fatorial(5));

************EXEMPLO RECURSIVO, É O FATORIAL DO NUMERO MULTIPLICADO PELO FATORIAL DO NUMERO ANTECESSOR, OU SEJA 5! * 4! SERIA 5 * 4X3X2X1 

function fatorial(n) {
    if(n == 1){
        return 1
    }else {
        return n * fatorial(n - 1)
    }

}

console.log(fatorial(6));

*/
