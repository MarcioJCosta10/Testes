let activesContractsWatch = "[{\"id\":\"75282\",\"plan\":\"1 MULTI 50\",\"status\":\"active\"}]"
let allContracts = JSON.parse(activesContractsWatch)

let contractNumberWatch = "75282"
let varAlterarPlan = "COMBO MULTI 50"

let valuePlanCurrent = [
  {"1 MULTI 50" : {"valor":"R$ 79,90","velocidade":"50 MB"},
   "1 MULTI 100" :{"valor":"R$ 99,90","velocidade":"100 MB"},
   "1 MULTI 200": {"valor":"R$ 129,90","velocidade":"200 MB"},
   "2 MULTI 50" : {"valor":"R$ 79,90","velocidade":"50 MB"},
   "2 MULTI 100" :{"valor":"R$ 99,90","velocidade":"100 MB"},
   "2 MULTI 200": {"valor":"R$ 129,90","velocidade":"200 MB"}
  }
]
let valueNewPlan = [
  {"COMBO MULTI 50" : {"valor":"R$ 79,99","velocidade":"50 MB"},
   "COMBO MULTI 150" :{"valor":"R$ 99,99","velocidade":"150 MB"},
   "COMBO MULTI 300": {"valor":"R$ 129,99","velocidade":"300 MB"},
   "COMBO MULTI 500": {"valor":"R$ 199,99","velocidade":"500 MB"},
   "COMBO MULTI 50 + FONE" : {"valor":"R$ 114,89","velocidade":"50 MB"},
   "COMBO MULTI 150 + FONE" : {"valor":"R$ 134,89","velocidade":"150 MB"},
   "COMBO MULTI 300 + FONE" : {"valor":"R$ 164,89","velocidade":"300 MB"},
   "COMBO MULTI 500 + FONE" : {"valor":"R$ 234,89","velocidade":"300 MB"},

  }

]

let dowLoadUploadPlan = [{
  "COMBO MULTI 50" : {"dowload":"50 MB","upload":"20 MB"},
  "COMBO MULTI 150" :{"dowload":"150 MB","upload":"60 MB"},
  "COMBO MULTI 300": {"dowload":"300 MB","upload":"120 MB"},
  "COMBO MULTI 500": {"dowload":"500 MB","upload":"200 MB"},
  "COMBO MULTI 50 + FONE" : {"dowload":"50 MB","upload":"20 MB"},
  "COMBO MULTI 150 + FONE" : {"dowload":"150 MB","upload":"60 MB"},
  "COMBO MULTI 300 + FONE" : {"dowload":"300 MB","upload":"120 MB"},
  "COMBO MULTI 500 + FONE" : {"dowload":"500 MB","upload":"200 MB"}

}]

console.log(dowLoadUploadPlan[0]['COMBO MULTI 500 + FONE'].dowload)
// for (let i = 0; i<allContracts.length; i++){
//   if((contractNumberWatch == allContracts[i].id && 
//     (allContracts[i].plan == '1 MULTI 50')|
//     (allContracts[i].plan == '2 MULTI 50')|
//     (allContracts[i].plan == '1 MULTI 100')|
//     (allContracts[i].plan == '2 MULTI 100')|
//     (allContracts[i].plan == '1 MULTI 200')|
//     (allContracts[i].plan == '2 MULTI 200')
//     )){
//       console.log( {
//           "planCurrent":valuePlanCurrent[0][allContracts[0].plan].velocidade,
//           "valueCurrent":valuePlanCurrent[0][allContracts[0].plan].valor,
//           "newPlan":valueNewPlan[0][varAlterarPlan].velocidade,
//           "newalue": valueNewPlan[0][varAlterarPlan].valor,
          
//           })
//   }
  

// }



