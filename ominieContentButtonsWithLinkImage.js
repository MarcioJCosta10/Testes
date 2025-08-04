function run(contactSource) {
    try {
  
      let mimeType = contactSource == "whatsapp" ? "application/json" : "application/vnd.lime.select+json"
      let text = "💙 *_B l a c k F r i d a y -- N - M u l t i F i b r a_* 💙\n\nAté *30/11/2023*, você pode contratar os *planos de internet* ou os serviços: *WiFi Mesh, HBO, Globo Play* e só pagar a partir de *janeiro de 2024!* 😱\n\n*O que você está esperando?*\n\n*_Vem ser Multi!_* 🚀"
      let linkImage = "https://blipmediastore.blip.ai/public-medias/Media_ce91da09-d9a8-4c2c-8179-c1e69390773d"
  
      let optDefault = [
        {
          "type": "reply",
          "reply": {
            "id": "ID 1.1",
            "title": "Prosseguir ▶️"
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
            "header": {
              "type": "image",
              "image": {
                "link": linkImage
              }
            },
            "body": {
              "text": textBody[contactSource]
            },
            "footer": { "text": "Use os botões abaixo para responder" },
            "action": {
              "buttons": optDefault
            }
          }
        },
        "instagram": {
          "scope": "immediate",
          "text": `${textBody[contactSource]}`,
          "options": optTemplate,
          "limitMenu": false
        },
        "facebook": {
          "scope": "immediate",
          "text": `${textBody[contactSource]}`,
          "options": optTemplate,
          "limitMenu": false
        },
        "blipchat": {
          "text": `${textBody[contactSource]}`,
          "options": optTemplate,
          "limitMenu": false
        }
      }
  
  
      return { "messageDynamic": listTemplate[contactSource], "mimeType": mimeType, "linkImage": contactSource == "whatsapp" ? "" : linkImage }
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