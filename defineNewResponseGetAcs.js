
//function run(responsegetacs) {
let response = { "success": true, "device": { "general": { "id": "00259E-HG8245H5-48575443D30F7F9D", "sn": "48575443D30F7F9D", "model": "HG8245H5", "manufacturer": "Huawei Technologies Co., Ltd" }, "status": { "lastInform": "2023-06-05T19:55:10.205Z", "registeredAt": "2023-04-13T15:02:33.646Z", "lastBoot": "2023-06-05T16:25:11.122Z", "online": true }, "wifi": { "2.4Ghz": { "enabled": true, "ssid": "Agora vai dar certo", "index": "1" } } } }//JSON.parse(responsegetacs)
console.log(response.device.wifi.hasOwnProperty("2.4Ghz"));
try {
    if (response.device.wifi["5Ghz"]) {
        console.log(response);
        //return response
    }
} catch (e) {
    let wifi = {
        "2.4Ghz": {
            "enabled": response.device.wifi["2.4Ghz"].enabled,
            "ssid": response.device.wifi["2.4Ghz"].ssid,
            "index": response.device.wifi["2.4Ghz"].index,
        },
        "5Ghz": {
            "enabled": false
        }
    }
    response.device.wifi = wifi
    console.log(response);
    //return response
}

//}