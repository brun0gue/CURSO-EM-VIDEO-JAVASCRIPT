let num = [4,6,1,8,3]
num.sort()
num.push(7)

console.log(num);
console.log(`o tamanho do vetor é de ${num.length}`);

let posicaoDoValor = num.indexOf(5)

if(posicaoDoValor == -1){
    console.log('valor não encontrado');
}else {
    console.log(`a posição desse valor está ${posicaoDoValor}`);
}










let series = ['the walking dead', 'máquina mortífera', 'breaking bad', 'Ozark', 'round 6']
series.sort()
/*
for(let show = 0; show < series.length; show++){
    console.log(series[show]);
}
VERSAO TRADICIONAL USANDO FOR
*/

for(let pos in series){
    console.log(series[pos]);
}
//VERSAO NOVA DO ECMASCRIPT, MTO MAIS SIMPLES 