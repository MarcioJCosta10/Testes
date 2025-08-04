let returnResponse = {
  scope: "immediate",
  text: "Escolha a data aqui ⬇️",
  options: [
    { text: "(Sábado) - 1/Abril" },
    { text: "(Sábado) - 8/Abril" },
    { text: "(Sábado) - 15/Abril" },
    { text: "(Sábado) - 22/Abril" },
  ],
};

let input = "(Sábado) - 1/Abri"
let validOptions = false
for(item in returnResponse.options){  
    if(input == returnResponse.options[item].text){
        validOptions = true
    }
}

console.log(validOptions);