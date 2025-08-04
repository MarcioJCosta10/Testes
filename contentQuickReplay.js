function run(contactSource) {
  let text = "Se preferir, *encaminho sua dúvida* para nossa equipe lhe enviar uma *resposta por e-mail*, ou podemos continuar conversando *sobre outros* assuntos.\n\n*Como você deseja prosseguir?*"
  let mimeType = "application/json"

  let messageDynamic =   {
    "recipient_type": "individual",
    "type": "interactive",
    "interactive": {
        "type": "button",
  
        "body": {
          "text": text
        },	
  "footer": {"text": "Use os botões abaixo para responder"},
        "action": {
          "buttons": [
            {
              "type": "reply",
              "reply": {
                "id": "ID 1.1",
                "title": "Reposta no e-mail 📩"
              }
            },
            {
              "type": "reply",
              "reply": {
                "id": "ID 1.2",
                "title": "Volte ao menu 📖"
              }         
            }, 
            {
              "type": "reply",
              "reply": {
                "id": "ID 1.3",
                "title": "Encerrar 👋"
              }         
            }             
          ]
        }
      }
    }

  if (contactSource != "whatsapp") {
    text = "Se preferir, <b>encaminho sua dúvida</b> para nossa equipe lhe enviar uma <b>resposta por e-mail</b>, ou podemos continuar conversando <b>sobre outros</b> assuntos.\n\n<b>Como você deseja prosseguir?</b>"
    mimeType = "application/vnd.lime.select+json"
    messageDynamic = {
      "scope": "immediate",
      "text": text,
      "options": [
        {
          "text":   "Reposta no e-mail 📩"
        },
        {
          "text": "Volte ao menu 📖"
        },
        {
          "text":"Encerrar 👋"
        }
      ],
    }
  }

  return { messageDynamic, mimeType }
}
