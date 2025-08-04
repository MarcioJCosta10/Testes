function run(contactSource) {
    let text = "*Regulamentos Thermas da Mata.* 📜\n\nPara o *bem-estar de todos e do meio ambiente* é preciso que as regras de convivência sejam *claras e respeitada por todos.* ⚖️\n\n*Escolha uma opção para prosseguir.*"
    let mimeType = "application/json"

    let messageDynamic ={
        "recipient_type": "individual",
        "type": "interactive",
        "interactive": {
          "type": "list",
          "body": {
            "text": text
          },
          "footer": {
            "text": "Clique aqui para visualizar."
          },
          "action": {
            "button": "👉 Opções:",
            "sections": [
              {
                "title": "Regulamentos 📜",
                "rows": [
                  {
                    "id": "ID 1.1",
                    "title": "Proibido 🚫",
                    "description": "Conheça o que é estritamente proibido aqui no parque."
                  },
                  {
                    "id": "ID 1.2",
                    "title": "Obrigatório 🛂",
                    "description": "Compreenda as responsabilidades de cada visitante."
                  },
                  {
                    "id": "ID 1.3",
                    "title": "Regimento interno 📕",
                    "description": "Fique atento às regras do nosso regimento interno."
                  },
                  {
                    "id": "ID 1.4",
                    "title": "Privacidade 👁‍🗨",
                    "description": "Leia a nossa política de privacidade para obter mais informações."
                  },
                  {
                    "id": "ID 1.5",
                    "title": "Duvidas comuns 🗣",
                    "description": "Está com dúvidas? Confira se há alguém que já respondeu."
                  }
                ]
              },
              {
                "title": "Outros ✨",
                "rows": [
                {
                    "id": "ID 1.6",
                    "title": "Comprar Ingressos 🛒",
                    "description": "Clique aqui para comprar seu ingresso."
                  },
                  {
                    "id": "ID 1.7",
                    "title": "Volte ao início 🏁",
                    "description": "Voltar ao início do atendimento."
                  }
                ]
              }
            ]
          }
        }
      }
      

    if (contactSource != "whatsapp") {
        text = "<b>Regulamentos Thermas da Mata.</b> 📜\n\nPara o <b>bem-estar de todos e do meio ambiente</b> é preciso que as regras de convivência sejam <b>claras e respeitada por todos.</b> ⚖️\n\n<b>Escolha uma opção para prosseguir.</b>"
        mimeType = "application/vnd.lime.select+json"
        messageDynamic = {
            "text": text,
            "options": [
                {
                    "text": "Proibido 🚫",
                    "previewText": "Proibido 🚫",
                    "index": 0,
                },
                {
                    "text":  "Obrigatório 🛂",
                    "previewText":  "Obrigatório 🛂",
                    "index": 1,
                },
                {
                    "text":  "Regimento interno 📕",
                    "previewText":  "Regimento interno 📕",
                    "index": 2,
                },
                {
                    "text": "Privacidade 👁‍🗨",
                    "previewText": "Privacidade 👁‍🗨",
                    "index": 3,
                },
                {
                    "text":  "Duvidas comuns 🗣",
                    "previewText":  "Duvidas comuns 🗣",
                    "index": 4,
                },
                {
                    "text": "Comprar Ingressos 🛒",
                    "previewText": "Comprar Ingressos 🛒",
                    "index": 5,
                },
                {
                    "text": "Volte ao início 🏁",
                    "previewText": "Volte ao início 🏁",
                    "index": 6,
                }
            ],
            "limitMenu": false
        }
    }

    return { messageDynamic, mimeType }
}
