let idPlanForChange =  idPlanForChange;
let alterarPlano = "COMBO MULTI 300";
let changePlanIsDowngrade = false;

let listIdPlans = [
  {  
    "COMBO MULTI 50": { idPlan1: 58, idPlan2: 60 },
    "COMBO MULTI 150": { idPlan1: 53, idPlan2: 56 },
    "COMBO MULTI 300": { idPlan1: 62, idPlan2: 64 },
    "COMBO MULTI 500": { idPlan1: 81, idPlan2: 82 }
  },
];

let idNewPlan1 = listIdPlans[0][alterarPlano].idPlan1;
let idNewPlan2 = listIdPlans[0][alterarPlano].idPlan2;

if (idPlanForChange == 52 || idPlanForChange == 4 ) {
  changePlanIsDowngrade = false;
}
if ((idPlanForChange == 53 || idPlanForChange == 56) && (idNewPlan1 == 58 || idNewPlan2 == 60 )) {
  changePlanIsDowngrade = true;
}
if ((idPlanForChange == 50 || idPlanForChange == 10) && (idNewPlan1 == 58 || idNewPlan2 == 60 )) {
  changePlanIsDowngrade = true;
}
if ((idPlanForChange == 51 || idPlanForChange == 43) && (idNewPlan1 == 58 || idNewPlan2 == 60 ||idNewPlan1 == 53 || idNewPlan2 == 56 )) {
  changePlanIsDowngrade = true;
}
if ((idPlanForChange == 62 || idPlanForChange == 64) && (idNewPlan1 == 53 || idNewPlan2 == 56 || idNewPlan1 == 58 || idNewPlan2 == 60  )) {
  changePlanIsDowngrade = true;
}
if ((idPlanForChange == 81 || idPlanForChange == 82) && (idNewPlan1 == 62 || idNewPlan2 == 64 || idNewPlan1 == 53 || idNewPlan2 == 56 || idNewPlan1 == 58 || idNewPlan2 == 60  )) {
  changePlanIsDowngrade = true;
}


console.log(idPlanForChange, idNewPlan1, idNewPlan2, changePlanIsDowngrade);


{
  "recipient_type": "individual",
  "type": "interactive",
  "interactive": {
      "type": "button",

      "body": {
        "text": "Ops! Voce escolheu um plano de *capacidade inferior* ao seu plano atual.\n\nPara ativar a *Watch TV* você *precisa manter a velocidade* ou *efetuar um upgrade*.\n\n*Como você deseja prosserguir?*"
      },
      "action": {
        "buttons": [
          {
            "type": "reply",
            "reply": {
              "id": "ID 1.1",
              "title": "Escolher outro 🔄"
            }
          },
          {
            "type": "reply",
            "reply": {
              "id": "ID 1.2",
              "title": "Com atendente 🧑‍💻"
            }         
          }             
        ]
      }
    }
  }