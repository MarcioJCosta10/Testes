let responseConsultBoleto = {
  page: "1",
  total: "1",
  registros: [
    {
      id_remessa: "0",
      gateway_link: "",
      nn_boleto: "",
      boleto: "",
      data_inicial: "0000-00-00",
      data_final: "0000-00-00",
      id: "1352720",
      liberado: "S",
      filial_id: "1",
      status: "A",
      data_emissao: "2022-09-02",
      data_vencimento: "2022-04-11",
      valor: "150.00",
      obs: "ONU HUAWEI - Terminal \u00d3ptico GPON n\u00e3o devolvida.",
      valor_recebido: "0.00",
      valor_aberto: "150.00",
      id_cliente: "34696",
      pagamento_valor: "",
      pagamento_data: "",
      id_carteira_cobranca: "10",
      credito_data: "",
      baixa_data: "",
      numero_parcela_recorrente: "",
      documento: "2620862/0",
      id_saida: "2620862",
      tipo_recebimento: "Boleto",
      tipo_renegociacao: "",
      valor_cancelado: "0.00",
      data_cancelamento: "",
      id_mot_cancelamento: "",
      id_renegociacao: "",
      id_cobranca: "271237",
      previsao: "S",
      id_renegociacao_novo: "",
      libera_periodo: "N",
      impresso: "N",
      forma_recebimento: "",
      arquivo_remessa_baixado: "",
      nparcela: "1",
      id_nota_gerada_opc4: "",
      status_cobranca: "P",
      tipo_cobranca: "I",
      id_contrato_principal: "",
      id_contrato_avulso: "57658",
      id_contrato: "0",
      id_nota_gerada: "0",
      id_im_imovel: "",
      parcela_proporcional: "N",
      linha_digitavel: "",
      duplicata: "",
      tipo_pagamento_cartao: "",
      id_sip: "",
      titulo_protestado: "S",
      desconto_condicional_valor: "",
      gerencianet_token: "",
      validade_desconto_condicional: "",
      id_conta: "174",
      motivo_alteracao: "",
      id_remessa_alteracao: "0",
      cancelamento_id_operador: "",
      baixa_id_operador: "",
      titulo_importado: "N",
      origem_importacao: "",
      ultima_atualizacao: "2022-09-06 17:31:34",
      aguardando_confirmacao_pagamento: "N",
      parcelado_cartao: "N",
      pix_txid: "5eea8931ab8043e2a3ec917f18b1f155",
      id_nota_gerada_opc2: "",
      id_nota_gerada_opc3: "",
      recebido_via_pix: "N",
    },
  ],
};

let r = responseConsultBoleto;
let id_array = [];
for (let x = 0; x < r.total; x++) {
  let dueDate = new Date(r.registros[x].data_vencimento);
  let currentDate = new Date();
  let dayCurrent = currentDate.getDate();
  let monthCurrent = currentDate.getMonth() + 1;
  let yearCurrent = currentDate.getFullYear();
  let dateFormatted = `${yearCurrent}-${monthCurrent}-${dayCurrent}`;
  let dateCompare = new Date(dateFormatted);
  dateCompare.setHours(-3);
  if (dueDate >= dateCompare) {
    let id = r.registros[x].id;
    id_array.push(id);
  }
}
console.log(id_array);
return id_array;
