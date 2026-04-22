let num = document.getElementById('num-digitado');
let analisadorNum = document.getElementById('analisador-num');
let res = document.querySelector('.res');
let valores = [];

function isNumero(n){
    if(Number(n) >= 1 && Number(n) <= 100){
        return true 
}else {
    return false
}}

function inLista(n, l){
    if(l.indexOf(Number(n)) != -1){
        return true
    } else {
        return false
    }
}

function adicionar() {
    if(isNumero(num.value) && !inLista(num.value, valores)){
        valores.push(Number(num.value))
        let item = document.createElement('option')
        item.text = `Valor ${num.value} adicionado.`
        analisadorNum.appendChild(item)
        res.innerHTML = ''
    }else {
        alert('Valor inválido ou já encontrado na lista.')
    }
    num.value = ''
    num.focus()
}

function finalizar(){
    if(valores.length == 0){
        alert('Adicione valores antes de finalizar!')

    }else {
        let tot = valores.length
        let maior = valores[0]
        let menor = valores[0]
        let soma = 0
        let media = 0
        for(let pos in valores){
            soma += valores[pos]
            if(valores[pos] > maior)
                maior = valores[pos]
            if(valores[pos] < menor)
                menor = valores[pos]
        }
        media = soma / tot
        res.innerHTML = ''
        res.innerHTML += `<p>Ao todo, temos ${tot} números cadastrados.</p>`
        res.innerHTML += `<p>O maior valor informado foi ${maior}</p>`
        res.innerHTML += `<p>O menor valor informado foi ${menor}</p>`
        res.innerHTML += `<p>Somando todos os valores, temos ${soma}.</p>`
        res.innerHTML += `<p>A média dos valores digitados é ${media}.</p>`
    }
}










/*
let numDigitado = document.getElementById('num-digitado');
let btnFinalizar = document.getElementById('btn-fin');
let btnAdicionar = document.getElementById('btnAdicionar');

let numerosDigitados = [];

btnAdicionar.addEventListener('click', () => {
    let valorDigitado = parseFloat(numDigitado.value);
    
    // Verificação de entrada vazia
    if (isNaN(valorDigitado)) {
        alert('Por favor, digite um valor numérico válido!');
        return;
    }
    
    if (numerosDigitados.includes(valorDigitado)) {
        alert(`O valor ${valorDigitado} já foi adicionado!`);
    } else if (valorDigitado >= 1 && valorDigitado <= 100) {
        let analisadorNum = document.getElementById('analisador-num');
        let option = document.createElement('option');
        option.text = `Valor ${valorDigitado} adicionado.`;
        analisadorNum.appendChild(option);
        numDigitado.value = '';
        numerosDigitados.push(valorDigitado);
    } else {
        alert('Por favor, digite um valor entre 1 e 100!');
    }
});

btnFinalizar.addEventListener('click', () => {
    let res = document.querySelector('.res');
    res.innerHTML = ''; // Limpa o resultado anterior
    
    if (numerosDigitados.length === 0) {
        res.innerHTML = 'Nenhum número foi adicionado!';
        return;
    }

    res.innerHTML += `Quantidade dos números: <strong>${numerosDigitados.length}</strong><br>`;
    let somados = numerosDigitados.reduce((total, num) => total + num, 0);
    res.innerHTML += `Soma dos números: <strong>${somados}</strong><br>`;
    let menorNum = Math.min(...numerosDigitados);
    res.innerHTML += `O menor número é: <strong>${menorNum}</strong><br>`;
    let maiorNum = Math.max(...numerosDigitados);
    res.innerHTML += `O maior número é: <strong>${maiorNum}</strong><br>`;
    let media = somados / numerosDigitados.length;
    res.innerHTML += `A média dos números é: <strong>${media.toFixed(2)}</strong>`;
});
*/