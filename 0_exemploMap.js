// /*
//     Map, Filter e Reduce são métodos para manipular arrays:
//     Map e Filter manipula o array e retorna no final outro array;
//     Reduce pode retornar qq coisa: numero,array,string,object,function;
    
//     A função de callback dentro do map será para iterar sobre cada elemento do array
//     um por um, e aplicar sobre cada um dos elementos a função que passaremos 
//     após;

//     O retorno será sempre um novo array então podemos armazenar esse retorno
//     em uma variável
// */

// const numero = [2,3,6,5,8,9];
// //function
// const novoArrayMap1 = numero.map((n)=>{
//     return n*2;
// })
// // arrow
// const novoArrayMap2 = numero.map(numero=>{
//     return numero*2;
// })
// // return imediato
// const novoArrayMap3 = numero.map(n =>  n * 2);

// //console.log(novoArrayMap3);

// let arrayInput = ['estrada','do','morro','grande'];

// let arrayIniciais = ['estrada','bairro','vila'];

// const newArrayInput = arrayInput.map(i => i.replace('estrada',''))
// console.log(newArrayInput)
// Exemplo reduce
let numeros = [2,3,4,5,6,7,8]
let soma = 0
for(let i = 0 ; i< numeros.length ; i++){
  soma +=numeros[i]
}
console.log('For normal',soma)
// Reduce espera pelo menos dois parâmetros
// 1º parametro é uma function de callback que espera dois parâmetros
// Parametro um é o valor atual na primeira iteração -- valorAcumulador
// Parametro dois é valor de fato que estou iterando -- valorArray

// 2º parametro é o valore inicial, é como se fosse a variável soma declarada vazia no flup normal
let somaComReduce = numeros.reduce(function(valorAcumulador, valorArray ){
  return valorAcumulador+valorArray
},0)

console.log('Soma com reduce',somaComReduce)

// Base RL
// Usar map quando quer um novo array com a mesma quantidade de itens do array original modificados

const number = [1,2,3]
number.map((item,index,array)=>{
  console.log(item,index,array)
  return item * 2;
  
})


