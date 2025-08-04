{
  "id": "c4f1ac66-de21-4e94-9f74-f164d1bf46b1",
  "owner": {
      "name": "testprincipal",
      "domain": "msging.net"
  },
  "flowId": "7404cf6c-45b6-4739-8c40-350bf880cefb",
  "user": "5511971390121@wa.gw.msging.net",
  "input": " https://blipmediastore.blob.core.windows.net/secure-medias/Media_d9010edb-f99c-4940-bb7f-10ff9b32f25dd243e195-bf2d-4833-b975-cd7e1fb4c4e8?sv=2019-07-07&st=2022-08-24T14%3A52%3A58Z&se=2022-08-24T15%3A22%3A58Z&sr=b&sp=r&sig=mePK9rHcfrFrIB8D0COiOG%2F0KR7DmIaYW1b4dS0dq7s%3D&secure=true",
  "states": [
      {
          "id": "b17e4bf5-0b3f-4114-a10d-5aa51bca0d4e",
          "inputActions": [],
          "outputActions": [],
          "outputs": [
              {
                  "stateId": "71aaca25-523d-4346-b7cd-bd9e8d8e243a",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:16.645014+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "1168531f-474f-4ccd-9bf6-216afb504959",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:16.6453022+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "6bf7f376-4480-4a57-9a4e-1315baf3c463",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:16.645305+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "fallback",
                  "conditionsCount": 0,
                  "timestamp": "2022-08-24T15:08:16.6453062+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              }
          ],
          "extensionData": {
              "name": "#Aviso finalização"
          },
          "timestamp": "2022-08-24T15:08:14.6803273+00:00",
          "elapsedMilliseconds": 2978,
          "warning": null,
          "error": null
      },
      {
          "id": "fallback",
          "inputActions": [
              {
                  "order": 0,
                  "type": "TrackEvent",
                  "parsedSettings": {
                      "extras": {
                          "stateId": "fallback",
                          "#stateName": "#Exceções",
                          "#stateId": "fallback",
                          "#messageId": "ABGHVRGXE5ASHwIQ_3VkLM9fmQLunck_-2Bmog",
                          "#previousStateId": "b17e4bf5-0b3f-4114-a10d-5aa51bca0d4e",
                          "#previousStateName": "#Aviso finalização"
                      },
                      "category": "flow",
                      "action": "#Exceções"
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:18.420755+00:00",
                  "elapsedMilliseconds": 2809,
                  "warning": null,
                  "error": null
              },
              {
                  "order": 0,
                  "type": "ProcessHttp",
                  "parsedSettings": {
                      "headers": {},
                      "method": "GET",
                      "uri": "https://nmt.nmultifibra.com.br/chatbot/has-watch/11408",
                      "responseStatusVariable": "statusGetAllContracts",
                      "responseBodyVariable": "responseGetAllContracts"
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:21.8992794+00:00",
                  "elapsedMilliseconds": 1651,
                  "warning": null,
                  "error": null
              },
              {
                  "order": 0,
                  "type": "ExecuteScript",
                  "parsedSettings": {
                      "function": "run",
                      "source": "function run(responseGetHasWatch) {\n    let allContracts = JSON.parse(responseGetHasWatch)    \n    let control = []\n\n    for (let i = 0; i < allContracts.length; i++) {\n        if (allContracts[i].status != \"inactive\") {\n            control.push(allContracts[i])\n        }\n    }\n    return control\n}",
                      "inputVariables": [
                          "responseGetAllContracts"
                      ],
                      "outputVariable": "activesContracts",
                      "LocalTimeZoneEnabled": false
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:23.6846841+00:00",
                  "elapsedMilliseconds": 914,
                  "warning": null,
                  "error": null
              },
              {
                  "order": 0,
                  "type": "ExecuteScript",
                  "parsedSettings": {
                      "function": "run",
                      "source": "function run(activesContractsWatch) {\n    try {\n        // get all contracts\n        let allContracts = JSON.parse(activesContractsWatch)\n\n        // count total contracts\n        let totalContracts = parseInt(allContracts.length)\n\n        return {\n            \"totalContracts\": totalContracts\n        };\n    } catch (error) {\n        return error;\n    }\n}\n",
                      "inputVariables": [
                          "activesContracts"
                      ],
                      "outputVariable": "contractsUser",
                      "LocalTimeZoneEnabled": false
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:25.0386157+00:00",
                  "elapsedMilliseconds": 1126,
                  "warning": null,
                  "error": null
              }
          ],
          "outputActions": [
              {
                  "order": 0,
                  "type": "ExecuteScript",
                  "parsedSettings": {
                      "function": "run",
                      "source": "\nfunction run(errorBloco) {\n    if (!errorBloco)\n        return errorBloco = 1;\n\n\n    let contagemErro = parseInt(errorBloco) + 1;\n\n    return contagemErro;\n\n}",
                      "inputVariables": [
                          "errorBloco"
                      ],
                      "outputVariable": "errorBloco",
                      "LocalTimeZoneEnabled": false
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:26.1653557+00:00",
                  "elapsedMilliseconds": 2027,
                  "warning": null,
                  "error": null
              },
              {
                  "order": 0,
                  "type": "ExecuteScript",
                  "parsedSettings": {
                      "function": "run",
                      "source": "function run(MensagemInicial) {\n    let input = MensagemInicial.toUpperCase()\n\n    // Regex Tipo plano para Google e Melhor Planp\n    const regexTipoPlano = /(Residencial|Condomínio|Empresarial|Corporativo)/gi\n\n    //Regex Google\n    let regexGoogle = /(Google)/gi\n    let regexPlano = /(MULTI Corporativo *\\d{2,3} [+] FONE)|(MULTI Corporativo *\\d{2,3})|(MULTI Empresarial *\\d{2,3} [+] FONE)|(MULTI Empresarial *\\d{2,3})|(MULTI *\\d{2,3} [+] FONE)|(MULTI FONE)|(MULTI \\d{2,3})/gi\n\n    let google = input.match(regexGoogle)\n    let planoGoogle = input.match(regexPlano)\n    let tipoPlanoGoogle = input.match(regexTipoPlano)\n\n    //Regex MelhorPlano\n    let regexMp = /(Melhor Plano)/gi\n    let regexMpP = new RegExp(/(MULTI Corporativo *\\d{2,3} [+] FONE)|(MULTI Corporativo *\\d{2,3})|(MULTI Empresarial *\\d{2,3} [+] FONE)|(MULTI Empresarial *\\d{2,3})|(MULTI *\\d{2,3} [+] FONE)|(MULTI FONE)|(MULTI \\d{2,3})/)\n\n    let melhorPlano = input.match(regexMp)\n    let planoMelhorP = input.match(regexMpP)\n    let tipoPlanoMP = input.match(regexTipoPlano)\n\n\n    if (google != null && planoGoogle != null) {\n        canal = google[0]\n        plano = planoGoogle[0]\n        let planoEscolhido;\n            switch(plano){\n                case \"MULTI 50\":\n                planoEscolhido = \"50 MEGA\";\n                break;\n\n                case \"MULTI 100\":\n                planoEscolhido = \"100 MEGA\";\n                break;\n\n                case \"MULTI 200\":\n                planoEscolhido = \"200 MEGA\";\n                break;\n\n                 case \"MULTI 500\":\n                planoEscolhido = \"500 MEGA\";\n                break;\n\n                case \"MULTI 50 + FONE\":\n                planoEscolhido = \"50 MEGA + FONE\";\n                break;\n\n                case \"MULTI 100 + FONE\":\n                planoEscolhido = \"100 MEGA + FONE\";\n                break;\n\n                case \"MULTI 200 + FONE\":\n                planoEscolhido = \"200 MEGA + FONE\";\n                break;\n\n                 case \"MULTI 500 + FONE\":\n                planoEscolhido = \"500 MEGA + FONE\";\n                break;\n\n                case \"MULTI FONE\":\n                planoEscolhido = \"MULTI FONE AVULSO\";\n                break;\n\n            }\n        if (tipoPlanoGoogle != null) {\n            tipoPlano = tipoPlanoGoogle[0]\n            return { planoEscolhido, canal, plano, tipoPlano, \"valid\": true }\n        }\n        else {\n            return { planoEscolhido, canal, plano, tipoPlano:\"RESIDENCIAL\", \"valid\": true}\n        }\n    }\n    else if (melhorPlano != null && planoMelhorP != null) {\n        canal = melhorPlano[0]\n        plano = planoMelhorP[0]\n        let planoEscolhido;\n            switch(plano){\n                case \"MULTI 50\":\n                planoEscolhido = \"50 MEGA\";\n                break;\n\n                case \"MULTI 100\":\n                planoEscolhido = \"100 MEGA\";\n                break;\n\n                case \"MULTI 200\":\n                planoEscolhido = \"200 MEGA\";\n                break;\n\n                 case \"MULTI 500\":\n                planoEscolhido = \"500 MEGA\";\n                break;\n\n                case \"MULTI 50 + FONE\":\n                planoEscolhido = \"50 MEGA + FONE\";\n                break;\n\n                case \"MULTI 100 + FONE\":\n                planoEscolhido = \"100 MEGA + FONE\";\n                break;\n\n                case \"MULTI 200 + FONE\":\n                planoEscolhido = \"200 MEGA + FONE\";\n                break;\n\n                 case \"MULTI 500 + FONE\":\n                planoEscolhido = \"500 MEGA + FONE\";\n                break;\n\n                case \"MULTI FONE\":\n                planoEscolhido = \"MULTI FONE AVULSO\";\n                break;\n\n            }\n        if(tipoPlanoMP != null){\n            tipoPlano = tipoPlanoMP[0]\n            return { planoEscolhido, canal, plano, tipoPlano, \"valid\": true }\n        } else{\n        return { planoEscolhido, canal, plano, tipoPlano:\"RESIDENCIAL\",\"valid\": true}\n        }\n    } else {\n        return {\n            \"valid\": false\n        }\n    }\n}",
                      "inputVariables": [
                          "input.content"
                      ],
                      "outputVariable": "validMensagemInicialException",
                      "LocalTimeZoneEnabled": false
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:28.1924947+00:00",
                  "elapsedMilliseconds": 783,
                  "warning": null,
                  "error": null
              }
          ],
          "outputs": [
              {
                  "stateId": "719fc4d7-f953-4f1d-8767-db3344b5f3ae",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758065+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "welcome",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:28.9758188+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "edf25dbd-49fc-40a6-83d0-e6ea9e05965f",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758195+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "30560371-7d4b-4d19-ae80-723550c65649",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:28.9758202+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "26235f95-50b5-4717-8d4a-2847940f0392",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758208+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "f64733d0-1931-43c9-b1ce-b4fe6e85c1e0",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758215+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "04475e83-71b1-4fd2-adb9-05eb05599293",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758221+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "b0e4242d-ed46-42ad-9ff6-ba05e9a3144c",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758227+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "b0e79a31-4cad-4edb-a649-ee7fd7fd3633",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:28.9758233+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "b0e4242d-ed46-42ad-9ff6-ba05e9a3144c",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758239+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "49531d0e-ea51-4d8b-a3e6-17f4db69d688",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758244+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "8724b15f-2d9e-4087-8bb9-7d7c503a109b",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:28.9758249+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "4bca00ee-5502-4b43-a83b-ecb49fac1c5b",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:28.9758253+00:00",
                  "elapsedMilliseconds": 518,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "welcome",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:29.4941435+00:00",
                  "elapsedMilliseconds": 493,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "onboarding",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:29.9879535+00:00",
                  "elapsedMilliseconds": 1174,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "71aaca25-523d-4346-b7cd-bd9e8d8e243a",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:31.1620078+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "d6e7e604-236c-4f32-b6d6-76c6e16a0b10",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:31.162014+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "welcome",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:31.1620161+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "welcome",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:31.1620235+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "welcome",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:31.1620246+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "welcome",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:31.1620258+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "424d98fa-8256-4587-afd7-1df4e40baeac",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:31.1620268+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "bdced85b-7f7a-4d0f-8208-7b386350167a",
                  "conditionsCount": 1,
                  "timestamp": "2022-08-24T15:08:31.1620278+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              },
              {
                  "stateId": "53881967-e692-49e7-afa0-1cf34a3ada92",
                  "conditionsCount": 2,
                  "timestamp": "2022-08-24T15:08:31.1620293+00:00",
                  "elapsedMilliseconds": 0,
                  "warning": null,
                  "error": null
              }
          ],
          "extensionData": {
              "name": "#Exceções"
          },
          "timestamp": "2022-08-24T15:08:17.6587334+00:00",
          "elapsedMilliseconds": 15385,
          "warning": null,
          "error": null
      },
      {
          "id": "53881967-e692-49e7-afa0-1cf34a3ada92",
          "inputActions": [
              {
                  "order": 0,
                  "type": "TrackEvent",
                  "parsedSettings": {
                      "extras": {
                          "stateId": "53881967-e692-49e7-afa0-1cf34a3ada92",
                          "#stateName": "#Volta ao bloco onde errou",
                          "#stateId": "53881967-e692-49e7-afa0-1cf34a3ada92",
                          "#messageId": "ABGHVRGXE5ASHwIQ_3VkLM9fmQLunck_-2Bmog",
                          "#previousStateId": "fallback",
                          "#previousStateName": "#Exceções"
                      },
                      "category": "flow",
                      "action": "#Volta ao bloco onde errou"
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:35.1210049+00:00",
                  "elapsedMilliseconds": 2385,
                  "warning": null,
                  "error": null
              },
              {
                  "order": 0,
                  "type": "ProcessHttp",
                  "parsedSettings": {
                      "headers": {
                          "Content-Type": "application/json",
                          "Authorization": ""
                      },
                      "method": "POST",
                      "body": "{\n    \"id\": \"fb6da7ff-4494-4a85-b991-2c4bb3537f22\",\n    \"method\": \"get\",\n    \"uri\": \"/threads/5511971390121@wa.gw.msging.net?refreshExpiredMedia=true\"\n}",
                      "uri": "https://http.msging.net/commands",
                      "responseStatusVariable": "statusGetLastMessage",
                      "responseBodyVariable": "reposnseGetLastMessage"
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:37.5066612+00:00",
                  "elapsedMilliseconds": 918,
                  "warning": null,
                  "error": null
              },
              {
                  "order": 0,
                  "type": "ExecuteScript",
                  "parsedSettings": {
                      "function": "run",
                      "source": "function run(response, previous) {\n\n    //parse response\n    let lastMessage = JSON.parse(response);\n\n    //define array of message sents\n    let arraySent = [];\n    let arrayItens = lastMessage.resource.items;\n\n    arrayItens.forEach((item) => {\n        if (item.direction === 'sent' && item.metadata['#stateId'] != '53881967-e692-49e7-afa0-1cf34a3ada92') {\n            arraySent.push(item)\n        }\n    })\n    // comparison type message\n    if (arraySent[0].type === 'application/json') {\n        let message = arraySent[0].content\n    }\n    if (arraySent[0].type === 'text/plain') {\n        let message = arraySent[0].content\n    }\n    // define stateid of message\n    let stateId = arraySent[0].metadata['#stateId']\n\n    //define type of message\n    let messageType = arraySent[0].type\n\n    return {\n        'message': message,\n        'stateId': stateId,\n        \"type\": messageType\n    }\n}\n\n",
                      "inputVariables": [
                          "reposnseGetLastMessage",
                          "state.previous.id"
                      ],
                      "outputVariable": "message",
                      "LocalTimeZoneEnabled": false
                  },
                  "continueOrError": false,
                  "timestamp": "2022-08-24T15:08:38.4251395+00:00",
                  "elapsedMilliseconds": 273,
                  "warning": null,
                  "error": "TypeError: resource is undefined"
              }
          ],
          "outputActions": [],
          "outputs": [],
          "extensionData": {
              "name": "#Volta ao bloco onde errou"
          },
          "timestamp": "2022-08-24T15:08:33.0449523+00:00",
          "elapsedMilliseconds": 5655,
          "warning": null,
          "error": "Take.Blip.Builder.ActionProcessingException: The processing of the action 'ExecuteScript' has failed\r\n ---> TypeError: resource is undefined\r\n   --- End of inner exception stack trace ---\r\n   at Take.Blip.Builder.FlowManager.ProcessActionsAsync(LazyInput lazyInput, IContext context, Action[] actions, ICollection`1 actionTraces, CancellationToken cancellationToken)\r\n   at Take.Blip.Builder.FlowManager.ProcessInputAsync(Message message, Flow flow, IContext messageContext, CancellationToken cancellationToken)"
      }
  ],
  "inputActions": [
      {
          "order": 0,
          "type": "ExecuteScript",
          "parsedSettings": {
              "function": "run",
              "source": "function run( telefoneCliente ) {\n    if(telefoneCliente.length == 30){\n        let contato = telefoneCliente.substring(2,13)\n    }else if(telefoneCliente.length == 29){\n        let contato = telefoneCliente.substring(2,12)\n    }\n        let DDD = contato.slice(0,2)\n    if(DDD == '11'){\n        return `0${contato}`;\n    }\n    else {\n        return `00${contato}`;\n    }           \n}",
              "inputVariables": [
                  "contact.identity"
              ],
              "outputVariable": "numeroContatoWhats"
          },
          "continueOrError": false,
          "timestamp": "2022-08-24T15:08:14.6818865+00:00",
          "elapsedMilliseconds": 893,
          "warning": null,
          "error": null
      },
      {
          "order": 0,
          "type": "SetVariable",
          "parsedSettings": {
              "variable": "whatsApp",
              "value": "011971390121"
          },
          "continueOrError": false,
          "timestamp": "2022-08-24T15:08:15.5750633+00:00",
          "elapsedMilliseconds": 1069,
          "warning": null,
          "error": null
      }
  ],
  "outputActions": [],
  "timestamp": "2022-08-24T15:08:39.0380115+00:00",
  "elapsedMilliseconds": 34703,
  "warning": null,
  "error": "Take.Blip.Builder.ActionProcessingException: The processing of the action 'ExecuteScript' has failed\r\n ---> TypeError: resource is undefined\r\n   --- End of inner exception stack trace ---\r\n   at Take.Blip.Builder.FlowManager.ProcessActionsAsync(LazyInput lazyInput, IContext context, Action[] actions, ICollection`1 actionTraces, CancellationToken cancellationToken)\r\n   at Take.Blip.Builder.FlowManager.ProcessInputAsync(Message message, Flow flow, IContext messageContext, CancellationToken cancellationToken)\r\n   at Take.Blip.Builder.FlowManager.ProcessInputAsync(Message message, Flow flow, IContext messageContext, CancellationToken cancellationToken)\r\n   at Take.Blip.Builder.FlowManager.ProcessInputAsync(Message message, Flow flow, IContext messageContext, CancellationToken cancellationToken)"
}