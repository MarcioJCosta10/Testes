let ixcResponseBoleto = {
  page: "1",
  total: "2",
  registros: [
    {
      id_remessa: "0",
      gateway_link:
        "https://visualizacao.gerencianet.com.br/emissao/315213_125321_CAMEH2/A4XB-315213-125321-LOXI5",
      nn_boleto: "426152182",
      boleto: "",
      pix: "",
      id: "1176483",
      liberado: "S",
      filial_id: "1",
      status: "A",
      data_emissao: "2022-04-07",
      data_vencimento: "2022-04-25",
      valor: "79.90",
      obs: "de 25/03/2022 at\u00e9 24/04/2022",
      valor_recebido: "0.00",
      valor_aberto: "79.90",
      id_cliente: "14957",
      pagamento_valor: "",
      pagamento_data: "",
      id_carteira_cobranca: "15",
      credito_data: "",
      baixa_data: "",
      numero_parcela_recorrente: "30",
      documento: "2045347",
      id_saida: "2045347",
      tipo_recebimento: "Gateway",
      tipo_renegociacao: "",
      valor_cancelado: "0.00",
      data_cancelamento: "",
      id_mot_cancelamento: "",
      id_renegociacao: "",
      id_cobranca: "213748",
      previsao: "S",
      id_renegociacao_novo: "",
      libera_periodo: "N",
      impresso: "S",
      forma_recebimento: "",
      arquivo_remessa_baixado: "",
      nparcela: "1",
      tipo_cobranca: "I",
      status_cobranca: "P",
      id_contrato_principal: "0",
      id_contrato_avulso: "",
      id_contrato: "25923",
      parcela_proporcional: "N",
      id_nota_gerada: "2097705",
      linha_digitavel: "36490.00019 00031.521305 00001.253210 5 00000000007990",
      id_im_imovel: "",
      tipo_pagamento_cartao: "",
      titulo_protestado: "N",
      duplicata: "",
      desconto_condicional_valor: "0.00",
      id_sip: "",
      validade_desconto_condicional: "0000-00-00",
      id_conta: "174",
      gerencianet_token: "",
      motivo_alteracao: "",
      id_remessa_alteracao: "",
      cancelamento_id_operador: "",
      baixa_id_operador: "",
      titulo_importado: "N",
      origem_importacao: "",
      ultima_atualizacao: "2022-05-25 12:15:08",
      aguardando_confirmacao_pagamento: "N",
      parcelado_cartao: "N",
      pix_txid: "7a9dee6ceb39479db5a0202dc0f77a9b",
      id_nota_gerada_opc2: "2066816",
      id_nota_gerada_opc3: "",
      id_nota_gerada_opc4: "",
    },
    {
      id_remessa: "0",
      gateway_link:
        "https://visualizacao.gerencianet.com.br/emissao/315213_146821_MACOR2/A4XB-315213-146821-CHOCA7",
      nn_boleto: "434243058",
      boleto: "",
      pix: "",
      id: "1210372",
      liberado: "S",
      filial_id: "1",
      status: "A",
      data_emissao: "2022-05-06",
      data_vencimento: "2022-05-25",
      valor: "79.90",
      obs: "de 25/04/2022 at\u00e9 24/05/2022",
      valor_recebido: "0.00",
      valor_aberto: "79.90",
      id_cliente: "14957",
      pagamento_valor: "",
      pagamento_data: "",
      id_carteira_cobranca: "15",
      credito_data: "",
      baixa_data: "",
      numero_parcela_recorrente: "31",
      documento: "2144537",
      id_saida: "2144537",
      tipo_recebimento: "Gateway",
      tipo_renegociacao: "",
      valor_cancelado: "0.00",
      data_cancelamento: "",
      id_mot_cancelamento: "",
      id_renegociacao: "",
      id_cobranca: "224292",
      previsao: "S",
      id_renegociacao_novo: "",
      libera_periodo: "N",
      impresso: "S",
      forma_recebimento: "",
      arquivo_remessa_baixado: "",
      nparcela: "1",
      tipo_cobranca: "I",
      status_cobranca: "P",
      id_contrato_principal: "0",
      id_contrato_avulso: "",
      id_contrato: "25923",
      parcela_proporcional: "N",
      id_nota_gerada: "2184375",
      linha_digitavel: "36490.00076 00031.521305 00001.468214 9 00000000007990",
      id_im_imovel: "",
      tipo_pagamento_cartao: "",
      titulo_protestado: "N",
      duplicata: "",
      desconto_condicional_valor: "0.00",
      id_sip: "",
      validade_desconto_condicional: "0000-00-00",
      id_conta: "174",
      gerencianet_token: "",
      motivo_alteracao: "",
      id_remessa_alteracao: "",
      cancelamento_id_operador: "",
      baixa_id_operador: "",
      titulo_importado: "N",
      origem_importacao: "",
      ultima_atualizacao: "2022-06-14 12:47:07",
      aguardando_confirmacao_pagamento: "N",
      parcelado_cartao: "N",
      pix_txid: "94e24d49a4b148509b57fb2ff52ddab8",
      id_nota_gerada_opc2: "2215766",
      id_nota_gerada_opc3: "",
      id_nota_gerada_opc4: "",
    },
  ],
};

let message = {
  "recipient_type": "individual",
  "type": "interactive",
  "interactive": {
      "type": "list",
      "body": {
          "text": "Sobre qual contrato você quer falar?"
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

if (ixcResponseBoleto.registros.length  < 10) {
  let j = 0
  for (let i = 0; i < ixcResponseBoleto.registros.length; i++) {
      if (ixcResponseBoleto.registros[0].id) {
          let idBoleto = ixcResponseBoleto.registros[0].id
          let vencimentoBoleto = ixcResponseBoleto.registros[0].data_vencimento
          let input = vencimentoBoleto;                  
          let dia = input.substring(8, )
          let mes = input.substring(5, 7)
          let ano = input.substring(0,4)
          let inputFormat = `${dia}-${mes}-${ano}`
          inputFormat = inputFormat.replace("-","/")
          inputFormat = inputFormat.replace("-","/")        

          j++
          message.interactive.action.sections[0].rows.push({
              "id": `ID 1.${j}`,
              "title": `Contrato: ${idBoleto}`,
              "description": `🟢 Vencimento: ${inputFormat}`
          })
      }
      
  }
  return{"message":message}  

}


