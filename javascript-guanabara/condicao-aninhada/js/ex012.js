// var agora = new Date()
// var hora = agora.getHours()
// console.log(`Agora são exatamente ${hora} horas`);

// if(hora <= 6 && hora > 24) {
//     console.log('boa madrugada!');
// } else if(hora >= 6 && hora <= 12) {
//     console.log('bom dia!');
// }else if(hora >= 12 && hora <= 18) {
//     console.log('boa tarde!');
// }else if(hora >= 18 && hora <= 24) {
//     console.log('boa noite!');
// } CODIGO FEITO POR MIM 

var agora = new Date()
var hora = agora.getHours()
console.log(`Agora são exatamente ${hora} horas`);

if(hora < 12){
    console.log('bom dia!');
}else if(hora <= 18) {
    console.log('boa tarde!');
}else {
    console.log('Boa noite!');
}//CODIGO DA AULA