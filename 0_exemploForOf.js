/*
 For of é um loop para percorrer arrays
*/

let arrayNotas = [100,50,30,98,81,60];

// o valor da posição do array vai para dado
for (let dado of arrayNotas){
    let aprovados=0;
    let reprovados=0;
    console.log(dado) // Será impresso o valor de cada uma das posições do array
    

    dado >= 60?aprovados++:reprovados++;
    console.log(`O numero de aprovados é ${aprovados}`)
    console.log(`O numero de reprovados é ${reprovados}`)

}




