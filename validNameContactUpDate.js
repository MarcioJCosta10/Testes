    
    try {
      let response = {"type":"application/vnd.lime.contact+json","resource":{"name":"Andreia","lastMessageDate":"2022-07-13T11:34:59.870Z","identity":"5511967260707@wa.gw.msging.net","email":"ao7471270@gmail.com","phoneNumber":"(11) 97260-1032","extras":{"avaliacaoAtendimento":"","tipoPlano":"Condomínio","Plano Escolhido":"50 MEGA","updatedContact":"true","ID":"6495","Nome":"Andreia de Oliveira Reis","CPF/CNPJ":"275.743.768-24","Endereço":"Est.Velha da Olaria, 1990 - Jd.ArcoIris","CEP":"06719-150","ALERTA":"PRODUTO EM COMODATO:  ","Bairro":"Jd.ArcoIris","DataContrato":"2017-02-08","setor":"comercial"},"source":"WhatsApp"},"method":"get","status":"success","id":"random.guid()","from":"postmaster@crm.msging.net/#iris-hosted-2","to":"chatbotrouter@msging.net/!iris-hosted-2-9cps4snq","metadata":{"#command.uri":"lime://chatbotrouter@msging.net/contacts/5511967260707@wa.gw.msging.net","uber-trace-id":"83ea3aa189e824b4%3A68ff2e755123e592%3A83ea3aa189e824b4%3A1"}}
      console.log(response);
      if (response.resource.extras.updatedContact == "true") {
          console.log(true)
      }
  } catch (e) {
    console.log(false)
  } 