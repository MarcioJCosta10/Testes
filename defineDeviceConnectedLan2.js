let response ={
    "2.4Ghz": {
        "ssid": "Nova_2.4Ghz",
        "channel": 11,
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
                "description": "Teste",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-71",
                "rssi": "-64",
                "signalQuality": "30",
                "txRate": "86",
                "uptime": "137",
                "workingTime": "11bgn"
            },
            {
                "ipAddress": "192.168.18.2",
                "mac": "66:35:F6:0F:B2:D8",
                "antennas": "2*2",
                "description": "",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-71",
                "rssi": "-64",
                "signalQuality": "30",
                "txRate": "86",
                "uptime": "137",
                "workingTime": "11bgn"
            },
            {
                "ipAddress": "192.168.18.2",
                "mac": "66:35:F6:0F:B2:D8",
                "antennas": "2*2",
                "description": "Teste",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-71",
                "rssi": "-64",
                "signalQuality": "30",
                "txRate": "86",
                "uptime": "137",
                "workingTime": "11bgn"
            },
            {
                "ipAddress": "192.168.18.2",
                "mac": "66:35:F6:0F:B2:D8",
                "antennas": "2*2",
                "description": "",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-71",
                "rssi": "-64",
                "signalQuality": "30",
                "txRate": "86",
                "uptime": "137",
                "workingTime": "11bgn"
            },
            {
                "ipAddress": "192.168.18.2",
                "mac": "66:35:F6:0F:B2:D8",
                "antennas": "2*2",
                "description": "Teste",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-71",
                "rssi": "-64",
                "signalQuality": "30",
                "txRate": "86",
                "uptime": "137",
                "workingTime": "11bgn"
            },
            {
                "ipAddress": "192.168.18.2",
                "mac": "66:35:F6:0F:B2:D8",
                "antennas": "2*2",
                "description": "",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-71",
                "rssi": "-64",
                "signalQuality": "30",
                "txRate": "86",
                "uptime": "137",
                "workingTime": "11bgn"
            },
            {
                "ipAddress": "192.168.18.2",
                "mac": "66:35:F6:0F:B2:D8",
                "antennas": "2*2",
                "description": "Teste",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-71",
                "rssi": "-64",
                "signalQuality": "30",
                "txRate": "86",
                "uptime": "137",
                "workingTime": "11bgn"
            },
            {
                "ipAddress": "192.168.18.2",
                "mac": "66:35:F6:0F:B2:D8",
                "antennas": "2*2",
                "description": "",
                "beanforming": false,
                "isDualBand": false,
                "frequency": "20M",
                "noise": "-71",
                "rssi": "-64",
                "signalQuality": "30",
                "txRate": "86",
                "uptime": "137",
                "workingTime": "11bgn"
            }
        ]
    },
    "5Ghz": {
        "ssid": "Nova_5Ghz",
        "channel": 149,
        "enabled": true,
        "status": true,
        "possibleChannels": [
            "36",
            "40",
            "44",
            "48",
            "52",
            "56",
            "60",
            "64",
            "100",
            "104",
            "108",
            "112",
            "116",
            "120",
            "124",
            "128",
            "132",
            "136",
            "140",
            "144",
            "149",
            "153",
            "157",
            "161"
        ],
        "standard": "11ac",
        "totalAssociations": 1,
        "associatedDevices": [
            {
                "ipAddress": "192.168.18.5",
                "mac": "1E:AF:FE:7A:F5:BC",
                "antennas": "1*1",
                "description": "M2010J19CG",
                "beanforming": true,
                "isDualBand": true,
                "frequency": "80M",
                "noise": "-88",
                "rssi": "-73",
                "signalQuality": "21",
                "txRate": "175",
                "uptime": "33",
                "workingTime": "11ac"
            },
            {
                "ipAddress": "192.168.18.5",
                "mac": "1E:AF:FE:7A:F5:BC",
                "antennas": "1*1",
                "description": "M2010J19CG",
                "beanforming": true,
                "isDualBand": true,
                "frequency": "80M",
                "noise": "-88",
                "rssi": "-73",
                "signalQuality": "21",
                "txRate": "175",
                "uptime": "33",
                "workingTime": "11ac"
            }
        ]
    }
}

//function run(responseGetDeviceWifi) {
	//let response = JSON.parse(responseGetDeviceWifi)

	let arrayInformationlan1 = []
	let arrayInformationlan2 = []
	//template lan2

	let messageLan2 = {
		"recipient_type": "individual",
		"type": "interactive",
		"interactive": {
			"type": "list",
			"body": {
				"text": "*Selecione um dispositivo* 🤔"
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

	let message2Lan2 = {
		"recipient_type": "individual",
		"type": "interactive",
		"interactive": {
			"type": "list",
			"body": {
				"text": "*Selecione mais dispositivos*"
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

	let message3Lan2 = {
		"recipient_type": "individual",
		"type": "interactive",
		"interactive": {
			"type": "list",
			"body": {
				"text": "*Selecione mais dispositivo*"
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


	//check if have two band
	if (response['5Ghz'].enabled == true) {

		let arrayDevicesLan1 = response['2.4Ghz'].associatedDevices
		let arrayDevicesLan2 = response['5Ghz'].associatedDevices

		let j = 0
        if(arrayDevicesLan1.length < 8){
            for (let i = 0; i < arrayDevicesLan1.length; i++) {
                j++
                messageLan1.interactive.action.sections[0].rows.push({
                    "id": `ID 1.${j}`,
                    "title": `Dispositivo ${j}`,
                    "description": `IP${arrayDevicesLan1[i].ipAddress} - MAC ${arrayDevicesLan1[i].mac}`
                })
    
            }

        }
		
        if(arrayDevicesLan2.length < 8){
            let k = 0
		for (let i = 0; i < arrayDevicesLan2.length; i++) {
			k++
			messageLan2.interactive.action.sections[0].rows.push({
				"id": `ID 1.${k}`,
				"title": `Dispositivo ${k}`,
				"description": `IP${arrayDevicesLan2[i].ipAddress} - MAC ${arrayDevicesLan2[i].mac}`
			})
		}

        }
		console.log(messageLan1.interactive.action.sections[0].rows);
        console.log(messageLan2.interactive.action.sections[0].rows);
		return {messageLan1, messageLan2}

	} else {

		let arrayDevicesLan1 = response['2.4Ghz'].associatedDevices

		for (let i = 0; i < arrayDevicesLan1.length; i++) {
			arrayInformationlan1.push({
				"ipAddress": arrayDevicesLan1[i].ipAddress,
				"mac": arrayDevicesLan1[i].mac,
				"name": arrayDevicesLan1[i].description.length != 0 ? arrayDevicesLan1[i].description : "Não definido"
			})
		}
	}

	return { arrayInformationlan1 }
//}