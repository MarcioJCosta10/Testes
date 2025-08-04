
function run(brandChoosedRouter) {

  let brandChoosedRouter = brandChoosedRouter

  if (brandChoosedRouter == "Intelbras") {
      return {
          recipient_type: "individual",
          type: "interactive",
          interactive: {
              type: "list",
              body: {
                  text: "*Agora, selecione o modelo do seu Intelbras:*",
              },
              action: {
                  button: "MODELOS INTELBRAS",
                  sections: [
                      {
                          title: "MODELOS",
                          rows: [
                              {
                                  id: "ID 1.1",
                                  title: "ACtion RF 1200",
                              },
                              {
                                  id: "ID 1.2",
                                  title: "ACtion RG 1200",
                              },{
                                id: "ID 1.3",
                                title: "GWM 2420 N",
                            },
                              {
                                  id: "ID 1.4",
                                  title: "IWR 1000N",
                              },
                              {
                                  id: "ID 1.5",
                                  title: "IWR 3000N",
                              }, {
                                id: "ID 1.6",
                                title: "NCloud",
                            },
                            {
                                id: "ID 1.7",
                                title: "RF 301K",
                            },{
                              id: "ID 1.8",
                              title: "Twibi Fast",
                          },
                            {
                                id: "ID 1.9",
                                title: "Mais opções de modelo",
                            },
                            {
                                id: "ID 1.10",
                                title: "Voltar ao menu",
                            }
                          ]
                      }
                  ]
              }
          }
      }
  }
  if (brandChoosedRouter == "Mercusys") {
      return {
          recipient_type: "individual",
          type: "interactive",
          interactive: {
              type: "list",
              body: {
                  text: "*Agora, selecione o modelo do seu Mercusys:*",
              },
              action: {
                  button: "MODELOS MERCUSYS",
                  sections: [
                      {
                          title: "MODELOS",
                          rows: [
                              {
                                  id: "ID 1.1",
                                  title: "AC10",
                              },
                              {
                                  id: "ID 1.2",
                                  title: "AC12",
                              },
                              {
                                  id: "ID 1.3",
                                  title: "AC12G",
                              },
                              {
                                  id: "ID 1.4",
                                  title: "MR50G",
                              },
                              {
                                  id: "ID 1.5",
                                  title: "MW155",
                              },
                              {
                                  id: "ID 1.6",
                                  title: "MW301R",
                              },
                              {
                                  id: "ID 1.7",
                                  title: "MW305R",
                              },
                              {
                                  id: "ID 1.8",
                                  title: "Mais opções de modelos",
                              },
                              {
                                  id: "ID 1.9",
                                  title: "Voltar ao menu",
                              }
                          ]
                      }
                  ]
              }
          }
      }
  }
  if (brandChoosedRouter == "Keo") {
      return {
          recipient_type: "individual",
          type: "interactive",
          interactive: {
              type: "list",
              body: {
                  text: "*Agora, selecione o modelo do seu Keo:*",
              },
              action: {
                  button: "MODELOS KEO",
                  sections: [
                      {
                          title: "MODELOS",
                          rows: [
                              {
                                  id: "ID 1.1",
                                  title: "KLR300N",
                              },
                              {
                                  id: "ID 1.2",
                                  title: "KLR301",
                              },
                              {
                                  id: "ID 1.3",
                                  title: "Nenhuma das opções",
                              },
                              {
                                  id: "ID 1.4",
                                  title: "Voltar ao menu",
                              }
                          ]
                      }
                  ]
              }
          }
      }
  }
  if (brandChoosedRouter == "LinkOne") {
      return {
          recipient_type: "individual",
          type: "interactive",
          interactive: {
              type: "list",
              body: {
                  text: "*Agora, selecione o modelo do seu LinkOne:*",
              },
              action: {
                  button: "MODELOS LINKONE",
                  sections: [
                      {
                          title: "MODELOS",
                          rows: [
                              {
                                  id: "ID 1.1",
                                  title: "L1-RWH332",
                              },
                              {
                                  id: "ID 1.2",
                                  title: "L1-RWH333",
                              },
                              {
                                  id: "ID 1.3",
                                  title: "L1-RWH342D",
                              },
                              {
                                  id: "ID 1.4",
                                  title: "L1-RW1234AC",
                              },
                              {
                                  id: "ID 1.5",
                                  title: "L1-RWH1235AC",
                              },
                              {
                                  id: "ID 1.6",
                                  title: "L1-RW131",
                              },
                              {
                                  id: "ID 1.7",
                                  title: "L1-RW141",
                              },
                              {
                                  id: "ID 1.8",
                                  title: "Mais opções de modelos",
                              },
                              {
                                  id: "ID 1.9",
                                  title: "Voltar ao menu",
                              }
                          ]
                      }
                  ]
              }
          }
      }
  } if (brandChoosedRouter == "LinkSys") {
      return {
          recipient_type: "individual",
          type: "interactive",
          interactive: {
              type: "list",
              body: {
                  text: "*Agora, selecione o modelo do seu LinkSys:*",
              },
              action: {
                  button: "MODELOS LINKSYS",
                  sections: [
                      {
                          title: "MODELOS",
                          rows: [
                              {
                                  id: "ID 1.1",
                                  title: "E900",
                              },
                              {
                                  id: "ID 1.2",
                                  title: "E1200",
                              },
                              {
                                  id: "ID 1.3",
                                  title: "EA2700",
                              },
                              {
                                  id: "ID 1.4",
                                  title: "E2500",
                              },
                              {
                                  id: "ID 1.5",
                                  title: "X1000",
                              },
                              {
                                  id: "ID 1.6",
                                  title: "WRT320N",
                              },
                              {
                                  id: "ID 1.7",
                                  title: "WRT300N",
                              },
                              {
                                  id: "ID 1.8",
                                  title: "Mais opções de modelos",
                              },
                              {
                                  id: "ID 1.9",
                                  title: "Voltar ao menu",
                              }
                          ]
                      }
                  ]
              }
          }
      }
  } if (brandChoosedRouter == "TP-Link") {
      return {
          recipient_type: "individual",
          type: "interactive",
          interactive: {
              type: "list",
              body: {
                  text: "*Agora, selecione o modelo do seu TP-Link:*",
              },
              action: {
                  button: "MODELOS TPLINK",
                  sections: [
                      {
                          title: "MODELOS",
                          rows: [
                              {
                                  id: "ID 1.1",
                                  title: "Archer C6",
                              },
                              {
                                  id: "ID 1.2",
                                  title: "Archer C20",
                              },
                              {
                                  id: "ID 1.3",
                                  title: "Archer C50",
                              },
                              {
                                  id: "ID 1.4",
                                  title: "Archer C80",
                              },
                              {
                                  id: "ID 1.5",
                                  title: "TL-WR820N",
                              },
                              {
                                  id: "ID 1.6",
                                  title: "TL-WR829N",
                              },
                              {
                                  id: "ID 1.7",
                                  title: "TL-WR840N",
                              },
                              {
                                  id: "ID 1.8",
                                  title: "Mais opções de modelos",
                              },
                              {
                                  id: "ID 1.9",
                                  title: "Voltar ao menu",
                              }
                          ]
                      }
                  ]
              }
          }
      }
  }
  if (brandChoosedRouter == "D-Link") {
      return {
          recipient_type: "individual",
          type: "interactive",
          interactive: {
              type: "list",
              body: {
                  text: "*Agora, selecione o modelo do seu D-Link:*",
              },
              action: {
                  button: "MODELOS D-LINK",
                  sections: [
                      {
                          title: "MODELOS",
                          rows: [
                              {
                                  id: "ID 1.1",
                                  title: "DIR608",
                              },
                              {
                                  id: "ID 1.2",
                                  title: "DIR611",
                              },
                              {
                                  id: "ID 1.3",
                                  title: "DIR615",
                              },
                              {
                                  id: "ID 1.4",
                                  title: "DIR809",
                              },
                              {
                                  id: "ID 1.5",
                                  title: "DIR819",
                              },
                              {
                                  id: "ID 1.6",
                                  title: "DIR825",
                              },
                              {
                                  id: "ID 1.7",
                                  title: "DIR610",
                              },
                              {
                                  id: "ID 1.8",
                                  title: "Mais opções de modelos",
                              },
                              {
                                  id: "ID 1.9",
                                  title: "Voltar ao menu",
                              }
                          ]
                      }
                  ]
              }
          }
      }
  }
  if (brandChoosedRouter == "Multilaser") {
      return {
          recipient_type: "individual",
          type: "interactive",
          interactive: {
              type: "list",
              body: {
                  text: "*Agora, selecione o modelo do seu Multilaser:*",
              },
              action: {
                  button: "MODELOS MULTILASER",
                  sections: [
                      {
                          title: "MODELOS",
                          rows: [
                              {
                                  id: "ID 1.1",
                                  title: "RE015",
                              },
                              {
                                  id: "ID 1.2",
                                  title: "RE018",
                              },
                              {
                                  id: "ID 1.3",
                                  title: "RE024",
                              },
                              {
                                  id: "ID 1.4",
                                  title: "RE027",
                              },
                              {
                                  id: "ID 1.5",
                                  title: "RE039",
                              },
                              {
                                  id: "ID 1.6",
                                  title: "RE040",
                              },
                              {
                                  id: "ID 1.7",
                                  title: "RE046",
                              },
                              {
                                  id: "ID 1.8",
                                  title: "Mais opções de modelos",
                              },
                              {
                                  id: "ID 1.9",
                                  title: "Voltar ao menu",
                              }
                          ]
                      }
                  ]
              }
          }
      }
  }

  if (brandChoosedRouter == "Huawei") {
    return {
        recipient_type: "individual",
        type: "interactive",
        interactive: {
            type: "list",
            body: {
                text: "*Agora, selecione o modelo do seu Huawei:*",
            },
            action: {
                button: "MODELOS HUAWEI",
                sections: [
                    {
                        title: "MODELOS",
                        rows: [
                            {
                                id: "ID 1.1",
                                title: "Huawei EG8145X6",
                            },
                            {
                                id: "ID 1.2",
                                title: "Huawei WiFi AX2",
                            },
                            {
                                id: "ID 1.3",
                                title: "Huawei WiFi AX2S",
                            },
                            {
                                id: "ID 1.4",
                                title: "Huawei WiFi AX3",
                            },
                            {
                                id: "ID 1.5",
                                title: "Huawei WiFi WS5200",
                            },
                            {
                                id: "ID 1.6",
                                title: "Huawei Wifi WS5800",
                            },
                            {
                                id: "ID 1.7",
                                title: "Huawei WS318n",
                            },
                            {
                                id: "ID 1.8",
                                title: "Mais opções de modelos",
                            },
                            {
                                id: "ID 1.9",
                                title: "Voltar ao menu",
                            }
                        ]
                    }
                ]
            }
        }
    }
}


}