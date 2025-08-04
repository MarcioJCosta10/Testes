
//function run(responseLastBoletoPay, payDayContract) {

	//get last payments 
	let responseLastBoletos = {
        "page": "1",
        "total": "38",
        "registros": [
            {
                "id_remessa": "0",
                "gateway_link": "https://download.gerencianet.com.br/v1/315213_487799_PAHI0/315213-487799-CAZE0",
                "nn_boleto": "582385249",
                "boleto": "",
                "data_inicial": "2023-06-25",
                "data_final": "2023-07-24",
                "id": "1747147",
                "liberado": "S",
                "filial_id": "1",
                "status": "R",
                "data_emissao": "2023-08-03",
                "data_vencimento": "2023-08-10",
                "valor": "79.90",
                "obs": "de 25/06/2023 até 24/07/2023",
                "valor_recebido": "79.90",
                "valor_aberto": "0.00",
                "id_cliente": "29687",
                "pagamento_valor": "81.68",
                "pagamento_data": "2023-08-01",
                "id_carteira_cobranca": "13",
                "credito_data": "2023-08-01",
                "baixa_data": "2023-08-01 17:48:37",
                "numero_parcela_recorrente": "38",
                "documento": "3855934",
                "id_saida": "3855934",
                "tipo_recebimento": "Pix",
                "tipo_renegociacao": "",
                "valor_cancelado": "0.00",
                "data_cancelamento": "",
                "id_mot_cancelamento": "",
                "id_renegociacao": "",
                "id_cobranca": "422538",
                "previsao": "S",
                "id_renegociacao_novo": "",
                "libera_periodo": "N",
                "impresso": "S",
                "forma_recebimento": "R",
                "arquivo_remessa_baixado": "",
                "nparcela": "1",
                "id_nota_gerada_opc4": "",
                "status_cobranca": "F",
                "tipo_cobranca": "I",
                "id_contrato_principal": "0",
                "id_contrato_avulso": "",
                "id_contrato": "51581",
                "id_nota_gerada": "3922201",
                "id_im_imovel": "",
                "parcela_proporcional": "N",
                "linha_digitavel": "36490.00019 00031.521305 00004.877999 6 00000000007990",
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
                "baixa_id_operador": "0",
                "titulo_importado": "N",
                "origem_importacao": "",
                "ultima_atualizacao": "2023-08-02 12:00:07",
                "aguardando_confirmacao_pagamento": "N",
                "parcelado_cartao": "N",
                "pix_txid": "106a5a3d95b54f82b3cbd2d264f4dc7a",
                "id_nota_gerada_opc2": "3885121",
                "id_nota_gerada_opc3": "",
                "recebido_via_pix": "S"
            },
            {
                "id_remessa": "0",
                "gateway_link": "https://download.gerencianet.com.br/v1/315213_471026_LENEM7/315213-471026-DAMAL9",
                "nn_boleto": "573311645",
                "boleto": "",
                "data_inicial": "0000-00-00",
                "data_final": "0000-00-00",
                "id": "1705645",
                "liberado": "S",
                "filial_id": "1",
                "status": "R",
                "data_emissao": "2023-06-02",
                "data_vencimento": "2023-06-26",
                "valor": "79.90",
                "obs": "de 25/05/2023 até 24/06/2023",
                "valor_recebido": "79.90",
                "valor_aberto": "0.00",
                "id_cliente": "29687",
                "pagamento_valor": "81.79",
                "pagamento_data": "2023-07-07",
                "id_carteira_cobranca": "13",
                "credito_data": "2023-07-07",
                "baixa_data": "2023-07-07 17:51:34",
                "numero_parcela_recorrente": "37",
                "documento": "3725894",
                "id_saida": "3725894",
                "tipo_recebimento": "Pix",
                "tipo_renegociacao": "",
                "valor_cancelado": "0.00",
                "data_cancelamento": "",
                "id_mot_cancelamento": "",
                "id_renegociacao": "",
                "id_cobranca": "407456",
                "previsao": "S",
                "id_renegociacao_novo": "",
                "libera_periodo": "N",
                "impresso": "S",
                "forma_recebimento": "R",
                "arquivo_remessa_baixado": "",
                "nparcela": "1",
                "id_nota_gerada_opc4": "",
                "status_cobranca": "F",
                "tipo_cobranca": "I",
                "id_contrato_principal": "0",
                "id_contrato_avulso": "",
                "id_contrato": "51581",
                "id_nota_gerada": "3812328",
                "id_im_imovel": "",
                "parcela_proporcional": "N",
                "linha_digitavel": "36490.00043 00031.521305 00004.710265 2 00000000007990",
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
                "baixa_id_operador": "0",
                "titulo_importado": "N",
                "origem_importacao": "",
                "ultima_atualizacao": "2023-07-08 12:00:04",
                "aguardando_confirmacao_pagamento": "N",
                "parcelado_cartao": "N",
                "pix_txid": "96dd3f1ce97e4b5580d12f339f42b537",
                "id_nota_gerada_opc2": "3775742",
                "id_nota_gerada_opc3": "",
                "recebido_via_pix": "S"
            },
            {
                "id_remessa": "0",
                "gateway_link": "https://download.gerencianet.com.br/v1/315213_439523_ENAPA6/315213-439523-DODRA7",
                "nn_boleto": "558556075",
                "boleto": "",
                "data_inicial": "0000-00-00",
                "data_final": "0000-00-00",
                "id": "1666446",
                "liberado": "S",
                "filial_id": "1",
                "status": "R",
                "data_emissao": "2023-05-02",
                "data_vencimento": "2023-05-25",
                "valor": "79.90",
                "obs": "de 25/04/2023 até 24/05/2023",
                "valor_recebido": "79.90",
                "valor_aberto": "0.00",
                "id_cliente": "29687",
                "pagamento_valor": "82.32",
                "pagamento_data": "2023-06-25",
                "id_carteira_cobranca": "13",
                "credito_data": "2023-06-25",
                "baixa_data": "2023-06-25 10:09:02",
                "numero_parcela_recorrente": "36",
                "documento": "3563664",
                "id_saida": "3563664",
                "tipo_recebimento": "Pix",
                "tipo_renegociacao": "",
                "valor_cancelado": "0.00",
                "data_cancelamento": "",
                "id_mot_cancelamento": "",
                "id_renegociacao": "",
                "id_cobranca": "392782",
                "previsao": "S",
                "id_renegociacao_novo": "",
                "libera_periodo": "N",
                "impresso": "S",
                "forma_recebimento": "R",
                "arquivo_remessa_baixado": "",
                "nparcela": "1",
                "id_nota_gerada_opc4": "",
                "status_cobranca": "F",
                "tipo_cobranca": "I",
                "id_contrato_principal": "0",
                "id_contrato_avulso": "",
                "id_contrato": "51581",
                "id_nota_gerada": "3648087",
                "id_im_imovel": "",
                "parcela_proporcional": "N",
                "linha_digitavel": "36490.00076 00031.521305 00004.395232 9 00000000007990",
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
                "baixa_id_operador": "0",
                "titulo_importado": "N",
                "origem_importacao": "",
                "ultima_atualizacao": "2023-06-25 12:00:03",
                "aguardando_confirmacao_pagamento": "N",
                "parcelado_cartao": "N",
                "pix_txid": "c23b2b9d58b44b5793adbcb72a2b17eb",
                "id_nota_gerada_opc2": "3684366",
                "id_nota_gerada_opc3": "",
                "recebido_via_pix": "S"
            }
        ]
    }//JSON.parse(responseLastBoletoPay)
	//define date last boleto
	let dateLastPay = responseLastBoletos.registros[0].data_vencimento;
	//define date payments contract
	const dayPay = "10"//payDayContract;

	//define variables to return
	let initialPeriod;
	let finalPeriod;

	//validate
	if (dayPay == "10") {
		//define initialPeriod
		let dayLastPay = "10";
		let monthInit = dateLastPay.substring(5, 7);
		    monthInit = parseInt(monthInit);
		    monthInit = monthInit.toString();
		    if (monthInit != "10" && monthInit != "11" && monthInit != "12") {
			    monthInit = `0${monthInit}`;
		    }
		let yearInit = dateLastPay.substring(0, 4);
		initialPeriod = `${yearInit}-${monthInit}-${dayLastPay}`;

		//define finalPeriod
		let dayFinish = "09";
		let monthFinish = dateLastPay.substring(5, 7);
		monthFinish = parseInt(monthFinish) + 1;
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
        //define initialPeriod
		let dayLastPay = "25";
		let monthInit = dateLastPay.substring(5, 7);
		    monthInit = parseInt(monthInit);
		    monthInit = monthInit.toString();
		    if (monthInit != "10" && monthInit != "11" && monthInit != "12") {
			    monthInit = `0${monthInit}`;
		    }
		let yearInit = dateLastPay.substring(0, 4);
		initialPeriod = `${yearInit}-${monthInit}-${dayLastPay}`;

		//define final period
		let dayFinish = "24";
		let monthFinish = dateLastPay.substring(5, 7);
		monthFinish = parseInt(monthFinish) + 1;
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
