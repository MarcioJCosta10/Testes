// let responseLastMessageNmtEstaAi = {"template":{"recipient_type":"individual","type":"interactive","interactive":{"type":"list","header":{"text":"","type":"text"},"body":{"text":"Para qual etapa gostaria de retornar?🤔"},"action":{"button":"Opções","sections":[{"title":"Recomendado","rows":[{"id":"ID 1.1","title":"Início","description":"Voltar ao menu inicial"},{"id":"ID 1.2","title":"Menu Assinante","description":"Ir ao menu do assinante"}]},{"title":"Recentes","rows":[{"id":"ID 2.1","title":"Voltar à etapa anterior","description":"É pessoa física ou jurídica?"},{"id":"ID 2.2","title":"Voltar 02 etapas","description":"Recognize-name"}]},{"title":"Ajuda","rows":[{"id":"ID 3.1","title":"Atendimento Humano","description":"Falar com um de nosso colaboradores"}]}]}}},"control":{"Inicio":{"idBlock":"welcome","idFlow":"testprincipal","idMasterState":"f10d5c62-964d-44fe-8f87-0beba4569351"},"Menu Assinante":{"idBlock":"e06998d1-f13e-4916-b151-4b3ddb86a9d7","idFlow":"testprincipal","idMasterState":"f10d5c62-964d-44fe-8f87-0beba4569351"},"Atendimento Humano":{"idBlock":"d6e7e604-236c-4f32-b6d6-76c6e16a0b10","idFlow":"testprincipal","idMasterState":"f10d5c62-964d-44fe-8f87-0beba4569351"},"Voltar à etapa anterior":{"idBlock":"aa939c5c-968d-46d5-b215-28f665154a44","idFlow":"modulodecontratacao","idMasterState":"f10d5c62-964d-44fe-8f87-0beba4569351"},"Voltar 02 etapas":{"idBlock":"09134748-4aed-47ce-a2f6-7e65f36d1937","idFlow":"testprincipal","idMasterState":"7404cf6c-45b6-4739-8c40-350bf880cefb"}}}

// // let response = JSON.parse(responseLastMessageNmtEstaAi.resource)
// // let response2 = JSON.parse(responseLastMessageNmtEstaAi.resource)
// // response = response['control']['Voltar à etapa anterior']
// // let idBlock = response.idBlock
// // let message = response2.template

// let response = responseLastMessageNmtEstaAi
// let idBlock = response.control['Voltar à etapa anterior'].idBlock
// let idFlow = response.control['Voltar à etapa anterior'].idFlow
// let message = response.template
// console.log(idFlow,idBlock,message)

let response = {"type":"application/json","message":"{\n  \"recipient_type\": \"individual\",\n  \"type\": \"interactive\",\n  \"interactive\": {\n      \"type\": \"button\",\n\n      \"body\": {\n        \"text\": \"*Opa!* 🥳\\nVocê está prestes a contratar o melhor serviço de internet de Cotia e região!\\n\\n*Velocidade e qualidade* é só com a *N-Multifibra!* 🚀\\n\\nEstá procurando uma solução para sua *casa* ou para sua *empresa?*\"\n      },\n      \"action\": {\n        \"buttons\": [\n          {\n            \"type\": \"reply\",\n            \"reply\": {\n              \"id\": \"ID 1.1\",\n              \"title\": \"Minha casa 🏘\"\n            }\n          },\n          {\n            \"type\": \"reply\",\n            \"reply\": {\n              \"id\": \"ID 1.2\",\n              \"title\": \"Minha empresa 🏢\"\n            }         \n          }             \n        ]\n      }\n    }\n  }"}
console.log(response.message)