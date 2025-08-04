/*
    For in é um loop para percorrer os atributos de um objeto:  

*/

const aluno = {nome: "Marcio", sobrenome: "Costa" };
const notas = {n1:10, n2:9, n3:8 };
const info = {...aluno,...notas};// Aqui é uma junção de objetos
    
    // cada propriedade do objeto será inserido dentro de dado
    // então dado a cada iteração vai conter as propriedades do objeto
    //variavel      //objeto
for (let dado   in   aluno){
    //console.log(dado); // Terá a chave de cada atributo

    //console.log(aluno[dado]); // Terá o valor de cada atributo

    console.log(`O ${dado} é ${aluno[dado]}`)
};
