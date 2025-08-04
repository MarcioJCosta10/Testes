


//function run(responsegetacs, responseGetDeviceWifi) {
    const responseAcs = {"success":true,"device":{"general":{"id":"00259E-EG8145X6-48575443F1424FA6","sn":"48575443F1424FA6","model":"EG8145X6","manufacturer":"Huawei Technologies Co., Ltd"},"status":{"lastInform":"2023-05-26T12:23:04.026Z","registeredAt":"2023-05-19T18:53:59.487Z","lastBoot":"2023-05-25T16:17:51.638Z","online":true},"wifi":{"2.4Ghz":{"enabled":true,"ssid":true,"index":"1"},"5Ghz":{"enabled":true,"index":"5"}}}}//JSON.parse(responsegetacs)
    const responseDeviceWiFi = {"2.4Ghz":{"ssid":"Nova_2.4Ghz","channel":1,"enabled":true,"status":true,"possibleChannels":["1","2","3","4","5","6","7","8","9","10","11","12","13"],"standard":"11ax","totalAssociations":1,"associatedDevices":[{"ipAddress":"192.168.18.2","mac":"66:35:F6:0F:B2:D8","antennas":"2*2","description":"","beanforming":false,"isDualBand":false,"frequency":"20M","noise":"-86","rssi":"-61","signalQuality":"33","txRate":"104","uptime":"5546","workingTime":"11bgn"}]},"5Ghz":{"ssid":"Nova_5Ghz","channel":149,"enabled":true,"status":true,"possibleChannels":["36","40","44","48","52","56","60","64","100","104","108","112","116","120","124","128","132","136","140","144","149","153","157","161"],"standard":"11ac","totalAssociations":0,"associatedDevices":[]}}// JSON.parse(responseGetDeviceWifi)

    if (responseDeviceWiFi["5Ghz"].enabled == true) {
        console.log( {
            "tipo": "dualBand",
            "nomeWifi": responseDeviceWiFi["2.4Ghz"].ssid,
            "index": responseAcs.device.wifi["2.4Ghz"].index,
            "nomeWifi5G": responseDeviceWiFi["5Ghz"].ssid,
            "index5G": responseAcs.device.wifi["5Ghz"].index,
        });
        return {
            "tipo": "dualBand",
            "nomeWifi": responseDeviceWiFi["2.4Ghz"].ssid,
            "index": responseAcs.device.wifi["2.4Ghz"].index,
            "nomeWifi5G": responseDeviceWiFi["5Ghz"].ssid,
            "index5G": responseAcs.device.wifi["5Ghz"].index,
        }
    }
    if (responseDeviceWiFi["2.4Ghz"]) {
        console.log({
            "tipo": "band",
            "nomeWifi": responseDeviceWiFi["2.4Ghz"].ssid,
            "index": responseAcs.device.wifi["2.4Ghz"].index,
        });
        return {
            "tipo": "band",
            "nomeWifi": responseDeviceWiFi["2.4Ghz"].ssid,
            "index": responseAcs.device.wifi["2.4Ghz"].index,
        }
    }
//}