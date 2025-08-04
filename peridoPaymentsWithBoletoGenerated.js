
//function run(payDayContract, responseBoletoChange) {

	//get last payments
	let responseLastBoletos = {
		"page": "1",
		"total": "1",
		"registros": [
			{
				"id_remessa": "0",
				"gateway_link": "https://download.gerencianet.com.br/v1/315213_508985_FOSI8/315213-508985-LEXI7",
				"nn_boleto": "590920348",
				"boleto": "",
				"data_inicial": "2023-07-10",
				"data_final": "2023-08-09",
				"id": "1770233",
				"liberado": "S",
				"filial_id": "1",
				"status": "A",
				"data_emissao": "2023-08-03",
				"data_vencimento": "2023-08-10",
				"valor": "99.90",
				"obs": "de 10/07/2023 até 09/08/2023",
				"valor_recebido": "0.00",
				"valor_aberto": "99.90",
				"id_cliente": "36883",
				"pagamento_valor": "",
				"pagamento_data": "",
				"id_carteira_cobranca": "15",
				"credito_data": "",
				"baixa_data": "",
				"numero_parcela_recorrente": "30",
				"documento": "3968830",
				"id_saida": "3968830",
				"tipo_recebimento": "Gateway",
				"tipo_renegociacao": "",
				"valor_cancelado": "0.00",
				"data_cancelamento": "",
				"id_mot_cancelamento": "",
				"id_renegociacao": "",
				"id_cobranca": "",
				"previsao": "S",
				"id_renegociacao_novo": "",
				"libera_periodo": "N",
				"impresso": "S",
				"forma_recebimento": "",
				"arquivo_remessa_baixado": "",
				"nparcela": "1",
				"id_nota_gerada_opc4": "",
				"status_cobranca": "",
				"tipo_cobranca": "I",
				"id_contrato_principal": "0",
				"id_contrato_avulso": "",
				"id_contrato": "60298",
				"id_nota_gerada": "0",
				"id_im_imovel": "",
				"parcela_proporcional": "N",
				"linha_digitavel": "36490.00076 00031.521305 00005.089859 8 00000000009990",
				"duplicata": "",
				"tipo_pagamento_cartao": "",
				"id_sip": "",
				"titulo_protestado": "N",
				"desconto_condicional_valor": "0.00",
				"gerencianet_token": "",
				"validade_desconto_condicional": "0000-00-00",
				"id_conta": "174",
				"motivo_alteracao": "",
				"id_remessa_alteracao": "",
				"cancelamento_id_operador": "",
				"baixa_id_operador": "",
				"titulo_importado": "N",
				"origem_importacao": "",
				"ultima_atualizacao": "2023-08-01 12:15:53",
				"aguardando_confirmacao_pagamento": "N",
				"parcelado_cartao": "N",
				"pix_txid": "",
				"id_nota_gerada_opc2": "",
				"id_nota_gerada_opc3": "",
				"recebido_via_pix": "N"
			}
		]
	}//JSON.parse(responseBoletoChange)

	//define date last boleto
	let dateLastPay = responseLastBoletos.registros[0].data_vencimento;
	console.log(dateLastPay);

	//define date payments contract
	const dayPay = "10"//payDayContract;

	//define variables to return
	let initialPeriod;
	let finalPeriod;

	//validate
	if (dayPay == "10") {

		//define final initialPeriod
		let dayLastPay = "10";
		let monthInit = dateLastPay.substring(5, 7);
		monthInit = parseInt(monthInit) - 1;
		monthInit = monthInit.toString();
		if (monthInit != "10" && monthInit != "11" && monthInit != "12") {
			monthInit = `0${monthInit}`;
		}
		let yearInit = dateLastPay.substring(0, 4);
		initialPeriod = `${yearInit}-${monthInit}-${dayLastPay}`;

		//define finalPeriod
		let dayFinish = "09";
		let monthFinish = dateLastPay.substring(5, 7);
		monthFinish = parseInt(monthFinish);
		monthFinish = monthFinish.toString();
		if (monthFinish != "10" && monthFinish != "11" && monthFinish != "12") {
			monthFinish = `0${monthFinish}`;
		}
		let yearFinish = dateLastPay.substring(0, 4);
		finalPeriod = `${yearFinish}-${monthFinish}-${dayFinish}`;

		console.log({ initialPeriod, finalPeriod });
		return { initialPeriod, finalPeriod }
	}

	if (dayPay == "25") {
		let dayLastPay = "25";
		let monthInit = dateLastPay.substring(5, 7);
		monthInit = parseInt(monthInit) - 1;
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

		console.log({ initialPeriod, finalPeriod });
		return { initialPeriod, finalPeriod }
	}

//}
