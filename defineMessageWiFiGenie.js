
//function run(responseGetDeviceWifi, responseGetDiagnosticResultWifi, changedChannelStatus, responsegetacs) {
    const responseAcs = {
    "2.4Ghz": {
        "ssid": "Nova_2.4Ghz",
        "channel": 1,
        "enabled": true,
        "status": true,
        "possibleChannels": [
            "1",
            "2",
            "3",
            "4",
            "5",
            "6",
            "7",
            "8",
            "9",
            "10",
            "11",
            "12",
            "13"
        ],
        "standard": "11ax",
        "totalAssociations": 1,
        "associatedDevices": [
            {
                "ipAddress": "192.168.18.2",
                "mac": "66:35:F6:0F:B2:D8",
                "antennas": "2*2",
                "description": "",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-63",
                "rssi": "-65",
                "signalQuality": "29",
                "txRate": "144",
                "uptime": "5224",
                "workingTime": "11bgn"
            }
        ]
    },
    "5Ghz": {
        "ssid": "Nova_5Ghz",
        "channel": 0,
        "enabled": true,
        "status": false,
        "possibleChannels": [
            ""
        ],
        "standard": "11ax",
        "totalAssociations": 0,
        "associatedDevices": []
    }
}//JSON.parse(responseGetDeviceWifi)
    const diagnosis = //JSON.parse(responseGetDiagnosticResultWifi)
    const hasDualBand = //JSON.parse(responsegetacs)
    let message = ""
    let explicacao = ""
    let messageDiagn = ""
//    try {

        if (hasDualBand.device.wifi['5Ghz'].enabled == true) {
            if (!responseAcs["2.4Ghz"]) {
                message = "Ops! Não localizei as *informações* do seu *equipamento.* 📴\n\nCertifique-se de que ele está *ligado.* 🟢"
                return message
            }

            if (responseAcs["2.4Ghz"] && responseAcs["5Ghz"] && diagnosis["2.4GHz"]) {

                if (diagnosis["2.4GHz"].shouldChange) { //&& !changedChannelStatus
                    messageDiagn = `*Analizamos* a sua *rede* para obtermos informações referente a *qualidade do sinal Wi-Fi.*\n\nSua rede *${responseAcs["2.4Ghz"].ssid}* está *configurada no canal* ${diagnosis["2.4GHz"].currentChannel}.\nSugerimos que *altere* para o canal: *${diagnosis["2.4GHz"].bestChannel}*.\n\n`
                }
                if (!diagnosis["2.4GHz"].shouldChange) {
                    messageDiagn = `*Analizamos* a sua *rede* para obtermos informações referente a *qualidade do sinal Wi-Fi.*\n\n*Sua rede está no melhor canal.* ✅\n\n`
                }

                message = `${messageDiagn}Detalhes da sua rede:\n\n*Rede 2.4Ghz*\n👉 Nome do Wi-Fi: *${responseAcs["2.4Ghz"].ssid}*\n👉 Canal do Wi-Fi: *${responseAcs["2.4Ghz"].channel}*\n👉 Total de aparelhos conectados: *${responseAcs["2.4Ghz"].totalAssociations}*\n\n*Rede 5 Ghz*: \n👉 Nome do Wi-Fi: *${responseAcs["5Ghz"].ssid}*\n👉 Canal do Wi-Fi: *${responseAcs["5Ghz"].channel}*\n👉 Total de aparelhos conectados: *${responseAcs["5Ghz"].totalAssociations}*`


                explicacao = `Você possuí *duas redes Wi-Fi* em frequências diferentes.\n\nA *frequência 2.4 GHz* tem um *maior alcance*, porém a *velocidade máxima* é de até *100Mbps*.\nJá a *frequência 5 GHz* é mais rápida, tem menos interferências, contudo, não vai tão longe.\n\n`
            }

            if (responseAcs["2.4Ghz"] && !responseAcs["5Ghz"]) {
                if (diagnosis["2.4GHz"].shouldChange) { // && !changedChannelStatus
                    messageDiagn = `Analizamos as informações referente a qualidade do sinal Wi-Fi.\n\nConcluímos que o canal do Wi-Fi deve ser alterado para o *canal: ${diagnosis["2.4GHz"].bestChannel}*.\n\n`
                }
                if (!diagnosis["2.4GHz"].shouldChange) {
                    messageDiagn = `Analizamos as informações referente a qualidade do sinal Wi-Fi.\n\nSua rede está no melhor canal.\n\n`
                }
                message = `${messageDiagn}Informações atuais da sua rede:\n👉 Nome do Wi-Fi: *${responseAcs["2.4Ghz"].ssid}*\n👉 Canal do Wi-Fi: *${responseAcs["2.4Ghz"].channel}*\n👉 Total de aparelhos conectados: *${responseAcs["2.4Ghz"].totalAssociations}*`

                explicacao = `Sua rede Wi-Fi utiliza a frequência 2.4 Ghz, essa frequência abrange uma área de cobertura maior, porém a velocidade máxima é de até 100Mbps`
            }

            return message

        } else {
            if (!responseAcs["2.4Ghz"]) {
                message = "Ops! Não localizei as *informações* do seu *equipamento.* 📴\n\nCertifique-se de que ele está *ligado.* 🟢"
                return message
            }
            if (responseAcs["2.4Ghz"] && diagnosis["2.4GHz"]) {

                if (diagnosis["2.4GHz"].shouldChange) { //&& !changedChannelStatus
                    messageDiagn = `*Analizamos* a sua *rede* para obtermos informações referente a *qualidade do sinal Wi-Fi.*\n\nSua rede *${responseAcs["2.4Ghz"].ssid}* está *configurada no canal* ${diagnosis["2.4GHz"].currentChannel}.\nSugerimos que *altere* para o canal: *${diagnosis["2.4GHz"].bestChannel}*.\n\n`
                }
                if (!diagnosis["2.4GHz"].shouldChange) {
                    messageDiagn = `*Analizamos* a sua *rede* para obtermos informações referente a *qualidade do sinal Wi-Fi.*\n\n*Sua rede está no melhor canal.* ✅\n\n`
                }

                message = `${messageDiagn}Detalhes da sua rede:\n\n*Rede 2.4Ghz*\n👉 Nome do Wi-Fi: *${responseAcs["2.4Ghz"].ssid}*\n👉 Canal do Wi-Fi: *${responseAcs["2.4Ghz"].channel}*\n👉 Total de aparelhos conectados: *${responseAcs["2.4Ghz"].totalAssociations}*`

                explicacao = `Sua rede Wi-Fi utiliza a frequência 2.4 Ghz, essa frequência abrange uma área de cobertura maior, porém a velocidade máxima é de até 100Mbps`
            }
            
            return message

        }

//     } catch (e) {

//         return false

//     }

// }