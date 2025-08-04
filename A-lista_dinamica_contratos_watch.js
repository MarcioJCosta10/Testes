//function run(activesContractsWatch) {    
  
    //let objectContracts = JSON.parse(activesContractsWatch)
    let objectContracts = [{"id":"73181","plan":"1 COMBO MULTI 100 Promocional","status":"active","hasWatch":false},{"id":"73182","plan":"1 COMBO MULTI 100 Promocional","status":"active","hasWatch":false}]    
 
     let message = {
         "recipient_type": "individual",
         "type": "interactive",
         "interactive": {
             "type": "list",
             "body": {
                 "text": "Sobre qual contrato você quer falar?"
             },
             "action": {
                 "button": "👉 Escolha aqui:",
                 "sections": [
                     {
                         "title": "",
                         "rows": [
                         ]
                     }
                 ],
             }
         }
     }
 
     let message2 = {
         "recipient_type": "individual",
         "type": "interactive",
         "interactive": {
             "type": "list",
             "body": {
                 "text": "Mais contratos que pode falar:"
             },
             "action": {
                 "button": "👉 Escolha aqui:",
                 "sections": [
                     {
                         "title": "",
                         "rows": [
                         ]
                     }
                 ],
             }
         }
     }
 
     if (objectContracts.length < 10) {
         let j = 0
         for (let i = 0; i < objectContracts.length; i++) {
             if (objectContracts[i]) {
                 idContrato = objectContracts[i].id
                 let plano = objectContracts[i].plan
                 j++
                 message.interactive.action.sections[0].rows.push({
                     "id": `ID 1.${j}`,
                     "title": `Contrato: ${idContrato}`,
                     "description": `🟢 Descrição do plano: ${plano}`
                 })
             }
             
         }
         //return{"message":message}  
         console.log({"message":message})       
         //console.log(message.interactive.action.sections[0].rows)
     }
     
     
     if (objectContracts.length > 10) {
         let j = 0
         for (let i = 0; i < 9; i++) {
             if (objectContracts[i]) {
                 
                 let idContrato = objectContracts[i].id
                 let plano = objectContracts[i].plan
                 j++
                 message.interactive.action.sections[0].rows.push({
                     "id": `ID 1.${j}`,
                     "title": `Contrato: ${idContrato}`,
                     "description": `🟢 Descrição do plano: ${plano}`
                 })
             }
         }
         message.interactive.action.sections[0].rows.push({
             "id": `ID 1.${10}`,
             "title": `Ver mais`,
             "description": `➕ Ver os outros planos`
         })
         let l = 0
         for (let k = 9; k < objectContracts.length; k++) {
             if (objectContracts[k]) {
                 
                 let idContrato = objectContracts[k].id
                 let plano = objectContracts[k].plan
                 l++
                 message2.interactive.action.sections[0].rows.push({
                     "id": `ID 2.${l}`,
                     "title": `Contrato: ${idContrato}`,
                     "description": `🟢 Descrição do plano: ${plano}`
                 })
             }
         }
         //return {"message":message, "message2": message2}
        console.log({"message":message, "message2": message2})
         //onsole.log(message2.interactive.action.sections[0].title)
    }
     
     
 //}

 // -----------------------------------------
