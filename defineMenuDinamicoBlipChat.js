function run(nameUserFormated) {

    let responseName = JSON.parse(nameUserFormated)
  
    let greeting = "{{greetingToUser}}"
  
    let contactHasOptin = "{{controlViewWelcome}}"
  
    let msg = {
      "text": `${responseName.name},${greeting}!\n\nAqui é o SoftBot!\n\nSou assistente virtual da Soft. 🤖\n\nPor aqui te ajudo com: cadastros, emissão de boletos e notas fiscais ou com um atendimento personalizado.\n\nAgora me diga, como quer contiuar?`,
      "options": [
        {
          "text": "Acessar cadastro ☑️",
          "previewText": "Acessar cadastro ☑️",
          "value": null,
          "index": 0,
          "type": null
        },
        {
          "text": "Me cadastrar 💻",
          "previewText": "Me cadastrar 💻",
          "value": null,
          "index": 1,
          "type": null
        },
        {
          "text": "Com atendente 👨‍💻",
          "previewText": "Com atendente 👨‍💻",
          "value": null,
          "index": 2,
          "type": null
        }
      ],
      "limitMenu": false
    }
    if (contactHasOptin) {
      msg = {
        "text": `${responseName.name},${greeting}!\n\nÉ muito legal falar com você novamente. \n\nPor aqui te ajudo com: cadastros, emissão de boletos e notas fiscais ou com um atendimento personalizado.\n\nAgora me diga, como quer contiuar?`,
        "options": [
          {
            "text": "Acessar cadastro ☑️",
            "previewText": "Acessar cadastro ☑️",
            "value": null,
            "index": 0,
            "type": null
          },
          {
            "text": "Me cadastrar 💻",
            "previewText": "Me cadastrar 💻",
            "value": null,
            "index": 1,
            "type": null
          },
          {
            "text": "Com atendente 👨‍💻",
            "previewText": "Com atendente 👨‍💻",
            "value": null,
            "index": 2,
            "type": null
          }
        ],
        "limitMenu": false
      }
    }
    return msg
  }
  