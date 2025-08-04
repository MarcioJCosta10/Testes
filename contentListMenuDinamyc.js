//function run(turn, contactSource) {
    try {
     let contactSource = "whatsap"
     let turn = 0
      let mimeType = "application/json"
      let Tturn = turn
  
      if (!Tturn) {
        Tturn = 0
      }
  
      let messages = [
        {
          "turn": 0,
          "message": {
            "recipient_type": "individual",
            "type": "interactive",
            "interactive": {
              "type": "list",
              "body": {
                "text": "Por favor, informe sua *cidade*!\n\nEscolha *uma opção* para prosseguir:"
              },
              "footer": {
                "text": "Clique aqui para visualizar."
              },
              "action": {
                "button": "👉 Opções:",
                "sections": [
                  {
                    "title": "Cidades  🏙",
                    "rows": [
                      {
                        "id": "ID 1.1",
                        "title": "Cotia 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.2",
                        "title": "Itapecerica 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.3",
                        "title": "Taboão da Serra 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.4",
                        "title": "Embu das Artes 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.5",
                        "title": "Itapevi 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.6",
                        "title": "Jandira 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.7",
                        "title": "Barueri 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.8",
                        "title": "Osasco 🌁",
                        "description": ""
                      }
  
                    ]
                  },
                  {
                    "title": "Outros ✨",
                    "rows": [
                      {
                        "id": "ID 2.1",
                        "title": "Mais opções ➕",
                        "description": "Ver mais cidades."
                      },
                      {
                        "id": "ID 2.2",
                        "title": "Voltar 🔙",
                        "description": "Voltar para o menu principal."
                      }
                    ]
                  },
  
                ]
              }
            }
          }
        },
        {
          "turn": 1,
          "message": {
            "recipient_type": "individual",
            "type": "interactive",
            "interactive": {
              "type": "list",
              "body": {
                "text": "Ok, aqui estão mais cidades!\n\nEscolha *uma opção* para prosseguir:"
              },
              "footer": {
                "text": "Clique aqui para visualizar."
              },
              "action": {
                "button": "👉 Opções:",
                "sections": [
                  {
                    "title": "Cidades  🏙",
                    "rows": [
                      {
                        "id": "ID 1.1",
                        "title": "Carapicuíba 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.2",
                        "title": "Santana Parnaíba 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.3",
                        "title": "Embu guaçu 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.4",
                        "title": "Guarulhos 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.5",
                        "title": "São Roque 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.6",
                        "title": "Pirapora BJ 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.7",
                        "title": "SP - Zona Oeste 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.8",
                        "title": "SP - Zona Sul 🌁",
                        "description": ""
                      }
  
                    ]
                  },
                  {
                    "title": "Outros ✨",
                    "rows": [
                      {
                        "id": "ID 2.1",
                        "title": "Mais opções ➕",
                        "description": "Ver mais cidades."
                      },
                      {
                        "id": "ID 2.2",
                        "title": "Voltar 🔙",
                        "description": "Voltar para o menu principal."
                      }
                    ]
                  },
  
                ]
              }
            }
          }
        },
        {
          "turn": 2,
          "message": {
            "recipient_type": "individual",
            "type": "interactive",
            "interactive": {
              "type": "list",
              "body": {
                "text": "Ok, aqui estão mais cidades!\n\nEscolha *uma opção* para prosseguir:"
              },
              "footer": {
                "text": "Clique aqui para visualizar."
              },
              "action": {
                "button": "👉 Opções:",
                "sections": [
                  {
                    "title": "Cidades  🏙",
                    "rows": [
                      {
                        "id": "ID 1.1",
                        "title": "SP - Zona Leste 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.2",
                        "title": "SP - Zona Norte 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.3",
                        "title": "Litoral de SP 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.4",
                        "title": "Interior de SP 🌁",
                        "description": ""
                      },
                      {
                        "id": "ID 1.5",
                        "title": "Outra cidade 🌁",
                        "description": ""
                      }
  
                    ]
                  },
                  {
                    "title": "Outros ✨",
                    "rows": [
                      {
                        "id": "ID 2.2",
                        "title": "Voltar 🔙",
                        "description": "Voltar para o menu principal."
                      }
                    ]
                  },
  
                ]
              }
            }
          }
        }
      ]
  
      if (contactSource != "whatsapp") {
        mimeType = "application/vnd.lime.select+json"
        messages = [
          {
            "turn": 0,
            "message": {
              "text": "Por favor, informe sua <b>cidade!</b>\n\nEscolha <b>uma opção</b> para prosseguir:",
              "options": [
                {
                  "text": "Cotia 🌁",
                  "previewText": "Cotia 🌁",
                  "index": 0,
  
                },
                {
                  "text": "Itapecerica 🌁",
                  "previewText": "Itapecerica 🌁",
                  "index": 1,
  
                },
                {
                  "text": "Taboão da Serra 🌁",
                  "previewText": "Taboão da Serra 🌁",
                  "index": 2,
  
                },
                {
                  "index": 3,
                  "text": "Taboão da Serra 🌁",
                  "previewText": "Taboão da Serra 🌁",
  
                },
                {
                  "index": 4,
                  "text": "Embu das Artes 🌁",
                  "previewText": "Embu das Artes 🌁",
  
                },
                {
                  "index": 5,
                  "text": "Itapevi 🌁",
                  "previewText": "Itapevi 🌁",
  
                },
                {
                  "index": 6,
                  "text": "Jandira 🌁",
                  "previewText": "Jandira 🌁",
  
                },
                {
                  "index": 7,
                  "text": "Barueri 🌁",
                  "previewText": "Barueri 🌁",
  
                },
                {
                  "index": 8,
                  "text": "Mais opções ➕",
                  "previewText": "Mais opções ➕",
  
                },
                {
                  "index": 9,
                  "text": "Voltar 🔙",
                  "previewText": "Voltar 🔙",
  
                }
              ],
              "limitMenu": false
            }
          },
          {
            "turn": 1,
            "message": {
              "text": "Ok, aqui estão mais cidades!\n\nEscolha <b>uma opção</b> para prosseguir:",
              "options": [
                {
                  "text": "Carapicuíba 🌁",
                  "previewText": "Carapicuíba 🌁",
                  "index": 0,
  
                },
                {
                  "text": "Santana Parnaíba 🌁",
                  "previewText": "Santana Parnaíba 🌁",
                  "index": 1,
  
                },
                {
                  "text": "Embu guaçu 🌁",
                  "previewText": "Embu guaçu 🌁",
                  "index": 2,
  
                },
                {
                  "index": 3,
                  "text": "Guarulhos 🌁",
                  "previewText": "Guarulhos 🌁",
  
                },
                {
                  "index": 4,
                  "text": "São Roque 🌁",
                  "previewText": "São Roque 🌁",
  
                },
                {
                  "index": 5,
                  "text": "Pirapora BJ 🌁",
                  "previewText": "Pirapora BJ 🌁",
  
                },
                {
                  "index": 6,
                  "text": "SP - Zona Oeste 🌁",
                  "previewText": "SP - Zona Oeste 🌁",
  
                },
                {
                  "index": 7,
                  "text": "SP - Zona Sul 🌁",
                  "previewText": "SP - Zona Sul 🌁",
  
                },
                {
                  "index": 8,
                  "text": "Mais opções ➕",
                  "previewText": "Mais opções ➕",
  
                },
                {
                  "index": 9,
                  "text": "Voltar 🔙",
                  "previewText": "Voltar 🔙",
  
                }
              ],
              "limitMenu": false
            }
          },
          {
            "turn": 2,
            "message": {
              "text": "Tudo bem, aqui estão mais cidades!\n\nEscolha <b>uma opção</b> para prosseguir:",
              "options": [
                {
                  "text": "SP - Zona Leste 🌁",
                  "previewText": "SP - Zona Leste 🌁",
                  "index": 0,
  
                },
                {
                  "text": "SP - Zona Norte 🌁",
                  "previewText": "SP - Zona Norte 🌁",
                  "index": 1,
  
                },
                {
                  "text": "Litoral de SP 🌁",
                  "previewText": "Litoral de SP 🌁",
                  "index": 2,
  
                },
                {
                  "index": 3,
                  "text": "Interior de SP 🌁",
                  "previewText": "Interior de SP 🌁",
  
                },
                {
                  "index": 4,
                  "text": "Outra cidade 🌁",
                  "previewText": "Outra cidade 🌁",
  
                },
                {
                  "index": 5,
                  "text": "Voltar 🔙",
                  "previewText": "Voltar 🔙",
  
                }
              ],
              "limitMenu": false
            }
          }
        ]
      }
      
      let sendMessage
      for (let index = 0; index < messages.length; index++) {
        if (messages[index].turn == Tturn) {
          sendMessage = messages[index].message
        }
      }
      console.log({ "message": sendMessage, "mimeType": mimeType });
      return { "message": sendMessage, "mimeType": mimeType }
  
    } catch (e) {
      return false
    }
  //}

