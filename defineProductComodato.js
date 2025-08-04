let response = {
  "page": "1",
  "total": "2",
  "registros": [
      {
          "id_almox": "14",
          "tipo_produto": "P",
          "id": "2070449",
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
          "data": "2021-08-20",
          "id_produto": "136",
          "qtde_saida": "1.000000000",
          "quantidade": "0.000000000",
          "unidade_sigla": "PC",
          "valor_unitario": "120.400000000",
          "valor_total": "120.40",
          "patrimonio": "0",
          "id_patrimonio": "29205",
          "numero_patrimonial": "GKL3W",
          "numero_serie": "46524B57236A139F",
          "id_contrato": "287",
          "id_devolucao": "",
          "descricao": "ONU Furukawa",
          "id_classificacao_tributaria": "7",
          "id_equipamento_tv": "",
          "mac": ""
      },
      {
          "id_almox": "14",
          "tipo_produto": "P",
          "id": "2070451",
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
          "data": "2021-08-20",
          "id_produto": "570",
          "qtde_saida": "1.000000000",
          "quantidade": "0.000000000",
          "unidade_sigla": "PC",
          "valor_unitario": "197.300000000",
          "valor_total": "197.30",
          "patrimonio": "0",
          "id_patrimonio": "28253",
          "numero_patrimonial": "3BYUZ",
          "numero_serie": "XQFQU21311013753",
          "id_contrato": "287",
          "id_devolucao": "",
          "descricao": "Roteador Huawei WIFI WS5200",
          "id_classificacao_tributaria": "7",
          "id_equipamento_tv": "",
          "mac": ""
      }
  ]
}
let registros = response.registros
let equipamentValid = false
for (let item in registros) {
 if(registros[item].descricao == "Roteador Huawei WIFI WS5200"){
  equipamentValid = true

 }
}
console.log(equipamentValid)