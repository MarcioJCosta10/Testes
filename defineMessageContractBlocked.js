

    let response = {
        "quantidadeBoleto": "3",
        "boleto01": {
            "valor": "R$34,28",
            "vencimento": "27/02/2023",
            "codigo": "36490.00084 00031.548209 00000.917344 2 00000000003428",
            "id": "1576812"
        },
        "boleto02": {
            "valor": "R$79,99",
            "vencimento": "27/03/2023",
            "codigo": "36490.00084 00031.548209 00000.937888 1 00000000007999",
            "id": "1576813"
        },
        "boleto03": {
            "valor": "R$79,99",
            "vencimento": "25/04/2023",
            "codigo": "36490.00019 00031.548209 00001.096643 1 00000000007999",
            "id": "1634414"
        }
    }//JSON.parse(ixcResponseBoleto)


    let lastDue = response.boleto01.vencimento 
    let idLastBoleto = response.boleto01.id
    let valueLastBoleto = response.boleto01.valor
    let message = `*Atenção!*\n\nSeu plano está *bloqueado* 🔴\n\nEfetue o pagamento do *boleto:*\n👉 *Nº:* ${idLastBoleto}\n👉 *Vencimento:* ${lastDue}\n👉 *Valor:* R$ ${valueLastBoleto}\n\nFaça o pagamento via 💠 *PIX* e libere sua conexão em *instantes!*\n\nOlhá só, se você pagar por *código de barras* ou pelo *boleto* o banco pode levar até *3 dias* para repassar o valor e *seu plano permanecerá bloqueado* nesse período.\n\n`
  
    return message 










