let inputUser = "saindogooglecontrataçãoindoatendimentohuman"; // input
let validInputUser = false

let blockOut = {    
  saindogooglecontrataçãoindoatendimentohumano: {
    bloco: "d6e7e604-236c-4f32-b6d6-76c6e16a0b10",
    setor: "comercial",
    
  },
}
if (blockOut[inputUser]) {
    validInputUser = true;
    return validInputUser, blockOut[inputUser]?blockOut[inputUser]:null
}


return validInputUser, blockOut[inputUser]?blockOut[inputUser]:null
