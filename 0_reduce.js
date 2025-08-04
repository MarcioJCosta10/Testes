// Quando usar o reduce
// Quando baseado no array original precisamos reduzir esse array para à um valor, 
// pode ser qq valor uma string, um objeto, um valor ou até um novo array;
                                                           //ponto de partida do accumulator só na primeira rodada do reduce
//const sumReduce = number.reduce((accumulator, item) => {}, 0);

const number = [1,2,3]
const sumReduce = number.reduce((accumulator, item, index, array ) => {
  return accumulator + item;
}, 0)


//const sumReduce = number.reduce((accumulator, item) => accumulator + item, 0);
// acummulator recebe 0, depois item recebe o valor do item depois acummulator e somado ao item esse resultado e atribuido ao accumulator





