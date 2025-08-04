let listaNames = {
  message1: {
    scope: "immediate",
    text: "Condomínios com disponibilidade",
    options: [
      { text: "Código: 306 Condomínio Parque Real" },
      { text: "Código: 276 Thermas da Mata" },
      { text: "Código: 212 Condomínio Tangará" },
      { text: "Código: 150 Condomínio Le Mont I" },
      { text: "Código: 53 Condomínio Le Mont II" },
      { text: "Nova consulta 🔎" },
      { text: "Não achei ❌" },
    ],
  },
  message2: "none",
  message3: "none",
};

let arrayOptions = listaNames.message1.options

let namesFilters = arrayOptions.filter((item, index, array) => {
  return item.text != "Nova consulta 🔎" && item.text != "Não achei ❌";
});

//console.log(namesFilters);

let nameCond = namesFilters.reduce((acc, item, index, array) => {
  return acc + item.text + "\n";
}, "");

console.log(nameCond);
// let stringAux = ""
// for (let i = 0; i < returnList.options.length; i++) {
//   if (returnList.options[i].text != "Nova consulta 🔎" && returnList.options[i].text != "Não achei ❌") {
//     stringAux = stringAux + returnList.options[i].text + "\n";
//   }

// }
// console.log(stringAux);
