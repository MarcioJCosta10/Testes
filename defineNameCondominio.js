//function run(newListCondominio) {
const listNames = {
  arrayName1: [
    "🏙 SEM VIABILIDADE - código: 363",
    "🏙 Refugios dos Amigos - código: 354",
    "🏙 Condomínio Residencial Belbancy - código: 338",
    "🏙 San Diego  - código: 331",
    "🏙 Vila Campestre 1 - código: 322",
    "🏙 Condomínio Residencial Monte Serrat II - código: 314",
    "🏙 Condominio Residencial Mont Serrat 2 - código: 313",
    "🏙 Condomínio Villa Domênica - código: 304",
    "🏙 Condomínio Granja Cristiana - código: 303",
    "🏙 Condomínio Santo Afonso I - código: 296",
  ],
  arrayName2: [
    "🏙 Residencial Vila Real - código: 283",
    "🏙 Condomínio Golden Park Vargem Grande - código: 279",
    "🏙 Parque Vivere Cotia - código: 227",
  ],

  arrayName3: "none",
  message1: {
    scope: "immediate",
    text: "Escolha o código aqui ⬇️",
    options: [
      { text: "Código: 363" },
      { text: "Código: 354" },
      { text: "Código: 338" },
      { text: "Código: 331" },
      { text: "Código: 322" },
      { text: "Código: 314" },
      { text: "Código: 313" },
      { text: "Código: 304" },
      { text: "Código: 303" },
      { text: "Código: 296" },
      { text: "Mais condomínios 🏙" },
    ],
  },
  message2: {
    scope: "immediate",
    text: "Escolha o código aqui ⬇️",
    options: [
      { text: "Código: 283" },
      { text: "Código: 279" },
      { text: "Código: 227" },
      { text: "Nova consulta 🔎" },
      { text: "Não achei ❌" },
    ],
  },
  message3: "none",
}; //JSON.parse(newListCondominio)
let arrayOptions = listNames.arrayName1;

let arrayOptions2 = listNames.arrayName2;

let namesFilters = arrayOptions.filter((item, index, array) => {
  return (
    item != "Nova consulta 🔎" &&
    item != "Não achei ❌" &&
    item != "Mais condomínios 🏙"
  );
});
let nameCond = namesFilters.reduce((acc, item, index, array) => {
  return acc + item + "\n\n";
}, "");

let namesFilters2 = arrayOptions2.filter((item, index, array) => {
  return (
    item != "Nova consulta 🔎" &&
    item != "Não achei ❌" &&
    item != "Mais condomínios 🏙"
  );
});
let nameCond2 = namesFilters2.reduce((acc, item, index, array) => {
  return acc + item + "\n\n";
}, "");


return {nameCond, nameCond2}

//}
