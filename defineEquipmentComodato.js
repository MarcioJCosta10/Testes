let response = {
  "page": "1",
  "total": "2",
  "registros": [
      {
          "id_almox": "52",
          "tipo_produto": "P",
          "id": "3186265",
          "pdesconto": "0.00000",
          "vdesconto": "0.00",
          "valor_total_html": "",
          "estoque": "S",
          "filial_id": "1",
          "pcomissao": "0.00",
          "fator_conversao": "1.000000000",
          "tipo": "S",
          "status_comodato": "E",
          "id_unidade": "11",
          "data": "2022-04-04",
          "id_produto": "570",
          "qtde_saida": "1.000000000",
          "quantidade": "0.000000000",
          "unidade_sigla": "PC",
          "valor_unitario": "202.090000000",
          "valor_total": "202.09",
          "patrimonio": "0",
          "id_patrimonio": "49060",
          "numero_patrimonial": "U16RP",
          "numero_serie": "XQFQU21911005573",
          "id_contrato": "245",
          "id_devolucao": "",
          "descricao": "Roteador Huawei WIFI WS5200",
          "id_classificacao_tributaria": "7",
          "id_equipamento_tv": "",
          "mac": ""
      },
      {
          "id_almox": "67",
          "tipo_produto": "P",
          "id": "1768470",
          "pdesconto": "0.00000",
          "vdesconto": "0.00",
          "valor_total_html": "",
          "estoque": "S",
          "filial_id": "1",
          "pcomissao": "0.00",
          "fator_conversao": "1.000000000",
          "tipo": "S",
          "status_comodato": "E",
          "id_unidade": "11",
          "data": "2021-06-05",
          "id_produto": "136",
          "qtde_saida": "1.000000000",
          "quantidade": "0.000000000",
          "unidade_sigla": "PÇ",
          "valor_unitario": "120.400000000",
          "valor_total": "120.40",
          "patrimonio": "0",
          "id_patrimonio": "24651",
          "numero_patrimonial": "HMR65",
          "numero_serie": "46494F475400FE24",
          "id_contrato": "245",
          "id_devolucao": "",
          "descricao": "ONU Furukawa",
          "id_classificacao_tributaria": "7",
          "id_equipamento_tv": "",
          "mac": ""
      }
  ]
}

if(response.total==2){
  let roteador = response.registros[0].descricao
  let onu = response.registros[1].descricao
    console.log(onu, roteador)
}