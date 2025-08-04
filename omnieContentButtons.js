function run(contactSource) {
    try {
  
      let mimeType = contactSource == "whatsapp" ? "application/json" : "application/vnd.lime.select+json"
  
      let text = "*Opa!* 🥳\nVocê está prestes a contratar o melhor serviço de internet de Cotia e região!\n\n*Velocidade e qualidade* é só com a *N-Multifibra!* 🚀\n\nEstá procurando uma solução para sua *casa* ou para sua *empresa?*"
      let textFooterWA = "Use os botões abaixo para responder."
  
      let optDefault = [
        {
          "type": "reply",
          "reply": {
            "id": "ID 1.1",
            "title": "Minha casa 🏘"
          }
        },
        {
          "type": "reply",
          "reply": {
            "id": "ID 1.2",
            "title": "Minha empresa 🏢"
          }
        }
      ]
  
      var textBody = {
        "whatsapp": text,
        "instagram": replaceAll(replaceAll(textMessage, "_", ""), "*", ""),
			  "facebook": replaceAll(replaceAll(textMessage, "_", ""), "*", ""),
        "blipchat": changeUnderLine(changeAsterisk(text)),
      }
  
      const optTemplate = []
      for (item in optDefault) {
        optTemplate.push(
          {
            "index": item,
            "text": optDefault[item].reply.title,
            "previewText": optDefault[item].reply.title
          }
        )
      }
  
      let listTemplate = {
        "whatsapp": {
          "recipient_type": "individual",
          "type": "interactive",
          "interactive": {
            "type": "button",
  
            "body": {
              "text": textBody[contactSource]
            },
            "footer": {
              "text": textFooterWA
            },
            "action": {
              "buttons": optDefault
            }
          }
        },
        "instagram": {
          "scope": "immediate",
          "text": textBody[contactSource],
          "options": optTemplate,
          "limitMenu": false
        },
        "facebook": {
          "scope": "immediate",
          "text": textBody[contactSource],
          "options": optTemplate,
          "limitMenu": false
        },
        "blipchat": {
          "text": textBody[contactSource],
          "options": optTemplate,
          "limitMenu": false
        }
      }
  
      return { "messageDynamic": listTemplate[contactSource], "mimeType": mimeType }
    } catch (e) {
      return false
    }
  
  
  }
  
  function replaceAll(text, value, replacer) {
    while (text.includes(value)) {
      text = text.replace(value, replacer)
    }
    return text
  }
  
  function changeAsterisk(texto) {
    return texto.replace(/\*(.*?)\*/g, '<b>$1</b>')
  }

  function changeUnderLine(textEdit) {
    let count = 0;
    return textEdit.replace(/\_/g, function (match) {
      count++
      return count % 2 === 1 ? "<i>" : "</i>"
    })
  }