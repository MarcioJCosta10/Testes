// Usar o filter quado precisar retornar uma quantidade de itens menor que a quantidade
// de itens do array original

const number = [1, 2, 3];
//no filter o valor so vai para o novo array que o filter vai criar se o resultado da comparação logica do filter nesse caso item é >= 2 for true;
const doubledNumber = number.filter((item, index, array) => {
  console.log(item, index, array);
  return item >= 2
});
console.log(doubledNumber);


const users = [
  { name: "Ada Lovelace", premium: true },
  { name: "Grace Hopper", premium: false },
  { name: "Alan Turing", premium: true },
  { name: "Linus Torvalds", premium: false },
  { name: "Margaret Hamilton", premium: true },
];
      
// const usersPremium = users.filter((user) => user.premium); resumido
                                 //   comparação logica do filter
const usersPremium = users.filter((user) => {  return user.premium })


