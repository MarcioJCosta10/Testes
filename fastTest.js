function run(){

let response = {

    "pix": {
        "dadosPix": {
            "calendario": {
                "criacao": "2025-02-04T20:57:58.694Z",
                "expiracao": 3600
            },
            "txid": "8bdfb4e3966b48f18c5ab0dcbbb40868",
            "revisao": 0,
            "status": "ATIVA",
            "valor": {
                "original": "149.99"
            },
            "chave": "6dcd3ee5-01d1-4f18-b974-cf9bad8b086a",
            "devedor": {
                "cpf": "33669434836",
                "nome": "Rebson Lacram De Freitas Marcal"
            },
            "solicitacaoPagador": "de 25/01/2025 ate 24/02/2025",
            "loc": {
                "id": 2017304,
                "location": "qrcodespix.sejaefi.com.br/v2/e46b0dd479b4483db42d507d5a6879fc",
                "tipoCob": "cob",
                "criacao": "2025-02-04T20:57:58.699Z"
            },
            "location": "qrcodespix.sejaefi.com.br/v2/e46b0dd479b4483db42d507d5a6879fc",
            "pixCopiaECola": "00020101021226830014BR.GOV.BCB.PIX2561qrcodespix.sejaefi.com.br/v2/e46b0dd479b4483db42d507d5a6879fc5204000053039865802BR5905EFISA6008SAOPAULO62070503***6304E131",
            "expiracaoPix": "04/02/2025 18:57:58"
        },
        "qrCode": {
            "qrcode": "00020101021226830014BR.GOV.BCB.PIX2561qrcodespix.sejaefi.com.br/v2/e46b0dd479b4483db42d507d5a6879fc5204000053039865802BR5905EFISA6008SAOPAULO62070503***6304E131",
            "imagemQrcode": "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"
        }
    },
    "gateway": {
        "gatewayNome": "GN"
    },
    "type": "success"
}
let link = `https://pix.sejaefi.com.br/cob/pagar/${response.pix.dadosPix.loc.location.split('/')[2]}`

return link

}


console.log(run());
