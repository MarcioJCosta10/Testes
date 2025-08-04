//function run(payDayContract, responseLastBoletoPay) {
let responseLastBoletos = {
  page: "1",
  total: "1",
  registros: [
    {
      id_remessa: "0",
      gateway_link:
        "https://download.gerencianet.com.br/v1/315482_127358_MADO3/315482-127358-RRAPA2",
      nn_boleto: "568053714",
      boleto: "",
      id: "1699008",
      liberado: "S",
      filial_id: "2",
      status: "A",
      data_emissao: "2023-05-26",
      data_vencimento: "2023-06-26",
      valor: "99.90",
      obs: "de 25/05/2023 at\u00e9 24/06/2023",
      valor_recebido: "0.00",
      valor_aberto: "99.90",
      id_cliente: "60572",
      pagamento_valor: "",
      pagamento_data: "",
      id_carteira_cobranca: "16",
      credito_data: "",
      baixa_data: "",
      numero_parcela_recorrente: "1",
      documento: "3718685",
      id_saida: "3718685",
      tipo_recebimento: "Gateway",
      tipo_renegociacao: "",
      valor_cancelado: "0.00",
      data_cancelamento: "",
      id_mot_cancelamento: "",
      id_renegociacao: "",
      id_cobranca: "",
      previsao: "S",
      id_renegociacao_novo: "",
      libera_periodo: "N",
      impresso: "S",
      forma_recebimento: "",
      arquivo_remessa_baixado: "",
      nparcela: "1",
      status_cobranca: "",
      tipo_cobranca: "I",
      id_contrato_principal: "0",
      id_contrato_avulso: "",
      id_contrato: "88342",
      id_nota_gerada: "0",
      id_im_imovel: "",
      parcela_proporcional: "N",
      linha_digitavel: "36490.00043 00031.548209 00001.273580 1 00000000009990",
      duplicata: "",
      tipo_pagamento_cartao: "",
      id_sip: "",
      titulo_protestado: "N",
      desconto_condicional_valor: "0.00",
      gerencianet_token: "",
      validade_desconto_condicional: "0000-00-00",
      id_conta: "174",
      motivo_alteracao: "",
      id_remessa_alteracao: "",
      cancelamento_id_operador: "",
      baixa_id_operador: "",
      titulo_importado: "N",
      origem_importacao: "",
      ultima_atualizacao: "2023-05-27 17:35:34",
      aguardando_confirmacao_pagamento: "N",
      parcelado_cartao: "N",
      pix_txid: "",
      id_nota_gerada_opc2: "",
      id_nota_gerada_opc3: "",
      recebido_via_pix: "N",
    },
  ],
};

const dayPay = "25"; //payDayContract;
let initialPeriod;
let finalPeriod;

//define last pay date "2023-05-25",
let dateLastPay = responseLastBoletos.registros[0].data_vencimento;

//define initial period payments
if (dayPay == "10") {
  let dayLastPay = "10";
  let monthInit = dateLastPay.substring(5, 7);
  monthInit = parseInt(monthInit)-1;
  monthInit = monthInit.toString();
  if (monthInit != "10" && monthInit != "11" && monthInit != "12") {
    monthInit = `0${monthInit}`;
  }
  let yearInit = dateLastPay.substring(0, 4);
  initialPeriod = `${yearInit}-${monthInit}-${dayLastPay}`;

  //define final period
  let dayFinish = "09";
  let monthFinish = dateLastPay.substring(5, 7);
  monthFinish = parseInt(monthFinish);
  monthFinish = monthFinish.toString();
  if (monthFinish != "10" && monthFinish != "11" && monthFinish != "12") {
    monthFinish = `0${monthFinish}`;
  }
  let yearFinish = dateLastPay.substring(0, 4);
  finalPeriod = `${yearFinish}-${monthFinish}-${dayFinish}`;
}
if (dayPay == "25") {
  let dayLastPay = "25";
  let monthInit = dateLastPay.substring(5, 7);
  monthInit = parseInt(monthInit)-1;
  monthInit = monthInit.toString();
  if (monthInit != "10" && monthInit != "11" && monthInit != "12") {
    monthInit = `0${monthInit}`;
  }
  let yearInit = dateLastPay.substring(0, 4);
  initialPeriod = `${yearInit}-${monthInit}-${dayLastPay}`;

  //define final period
  let dayFinish = "24";
  let monthFinish = dateLastPay.substring(5, 7);
  monthFinish = parseInt(monthFinish);
  monthFinish = monthFinish.toString();
  if (monthFinish != "10" && monthFinish != "11" && monthFinish != "12") {
    monthFinish = `0${monthFinish}`;
  }
  let yearFinish = dateLastPay.substring(0, 4);
  finalPeriod = `${yearFinish}-${monthFinish}-${dayFinish}`;
}

console.log(initialPeriod, finalPeriod);
