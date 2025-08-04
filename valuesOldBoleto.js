//function run(responseLastBoletoPay, datePreviousObs, periodPayments) {
    
    let responsePerioPay = {
        "initialPeriod": "2023-08-10",
        "finalPeriod": "2023-09-09",
        "goBackMonth": false
    }//JSON.parse(periodPayments)
    let periodInitialPayment = responsePerioPay.initialPeriod
    let periodFinalPayment = responsePerioPay.finalPeriod
    let responseBoleto = {
        "page": "1",
        "total": "46",
        "registros": [
            {
                "id_remessa": "0",
                "gateway_link": "https://download.gerencianet.com.br/v1/315213_504000_BOXI2/315213-504000-XIENA9",
                "nn_boleto": "590689387",
                "boleto": "",
                "data_inicial": "2023-07-10",
                "data_final": "2023-08-09",
                "id": "1761801",
                "liberado": "S",
                "filial_id": "1",
                "status": "R",
                "data_emissao": "2023-07-22",
                "data_vencimento": "2023-08-10",
                "valor": "99.90",
                "obs": "de 10/07/2023 até 09/08/2023",
                "valor_recebido": "99.90",
                "valor_aberto": "0.00",
                "id_cliente": "8615",
                "pagamento_valor": "99.90",
                "pagamento_data": "2023-08-08",
                "id_carteira_cobranca": "15",
                "credito_data": "2023-08-09",
                "baixa_data": "2023-08-09 03:37:37",
                "numero_parcela_recorrente": "46",
                "documento": "3960394",
                "id_saida": "3960394",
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
                "forma_recebimento": "R",
                "arquivo_remessa_baixado": "",
                "nparcela": "1",
                "id_nota_gerada_opc4": "",
                "status_cobranca": "",
                "tipo_cobranca": "I",
                "id_contrato_principal": "0",
                "id_contrato_avulso": "",
                "id_contrato": "13628",
                "id_nota_gerada": "0",
                "id_im_imovel": "",
                "parcela_proporcional": "N",
                "linha_digitavel": "36490.00092 00031.521305 00005.040001 9 00000000009990",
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
                "ultima_atualizacao": "2023-08-09 23:15:13",
                "aguardando_confirmacao_pagamento": "N",
                "parcelado_cartao": "N",
                "pix_txid": "",
                "id_nota_gerada_opc2": "",
                "id_nota_gerada_opc3": "",
                "recebido_via_pix": "N"
            },
            {
                "id_remessa": "0",
                "gateway_link": "https://download.gerencianet.com.br/v1/315213_478837_ENANAE1/315213-478837-CORPA1",
                "nn_boleto": "579070450",
                "boleto": "",
                "data_inicial": "2023-06-10",
                "data_final": "2023-07-09",
                "id": "1721034",
                "liberado": "S",
                "filial_id": "1",
                "status": "R",
                "data_emissao": "2023-06-19",
                "data_vencimento": "2023-07-10",
                "valor": "99.90",
                "obs": "de 10/06/2023 até 09/07/2023",
                "valor_recebido": "99.90",
                "valor_aberto": "0.00",
                "id_cliente": "8615",
                "pagamento_valor": "99.90",
                "pagamento_data": "2023-07-07",
                "id_carteira_cobranca": "15",
                "credito_data": "2023-07-08",
                "baixa_data": "2023-07-08 03:43:48",
                "numero_parcela_recorrente": "45",
                "documento": "3743568",
                "id_saida": "3743568",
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
                "forma_recebimento": "R",
                "arquivo_remessa_baixado": "",
                "nparcela": "1",
                "id_nota_gerada_opc4": "",
                "status_cobranca": "",
                "tipo_cobranca": "I",
                "id_contrato_principal": "0",
                "id_contrato_avulso": "",
                "id_contrato": "13628",
                "id_nota_gerada": "3911595",
                "id_im_imovel": "",
                "parcela_proporcional": "N",
                "linha_digitavel": "36490.00092 00031.521305 00004.788378 9 00000000009990",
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
                "ultima_atualizacao": "2023-07-20 09:46:49",
                "aguardando_confirmacao_pagamento": "N",
                "parcelado_cartao": "N",
                "pix_txid": "abf38120e65d49c89f513a65c1381376",
                "id_nota_gerada_opc2": "3874522",
                "id_nota_gerada_opc3": "",
                "recebido_via_pix": "N"
            },
            {
                "id_remessa": "0",
                "gateway_link": "https://download.gerencianet.com.br/v1/315213_454033_DROCA2/315213-454033-LECHO6",
                "nn_boleto": "568001222",
                "boleto": "",
                "data_inicial": "0000-00-00",
                "data_final": "0000-00-00",
                "id": "1680451",
                "liberado": "S",
                "filial_id": "1",
                "status": "R",
                "data_emissao": "2023-05-22",
                "data_vencimento": "2023-06-12",
                "valor": "99.90",
                "obs": "de 10/05/2023 até 09/06/2023",
                "valor_recebido": "99.90",
                "valor_aberto": "0.00",
                "id_cliente": "8615",
                "pagamento_valor": "99.90",
                "pagamento_data": "2023-06-07",
                "id_carteira_cobranca": "15",
                "credito_data": "2023-06-08",
                "baixa_data": "2023-06-08 03:05:39",
                "numero_parcela_recorrente": "44",
                "documento": "3615944",
                "id_saida": "3615944",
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
                "forma_recebimento": "R",
                "arquivo_remessa_baixado": "",
                "nparcela": "1",
                "id_nota_gerada_opc4": "",
                "status_cobranca": "",
                "tipo_cobranca": "I",
                "id_contrato_principal": "0",
                "id_contrato_avulso": "",
                "id_contrato": "13628",
                "id_nota_gerada": "3801663",
                "id_im_imovel": "",
                "parcela_proporcional": "N",
                "linha_digitavel": "36490.00043 00031.521305 00004.540332 1 00000000009990",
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
                "ultima_atualizacao": "2023-06-20 09:11:06",
                "aguardando_confirmacao_pagamento": "N",
                "parcelado_cartao": "N",
                "pix_txid": "",
                "id_nota_gerada_opc2": "3765083",
                "id_nota_gerada_opc3": "",
                "recebido_via_pix": "N"
            }
        ]
    }//JSON.parse(responseLastBoletoPay)

    //define description current plan
    let descriptioPlanCurrent = "2 MULTI 100"//"{{valuePlanCurrent@descriptioPlanCurrent}}"

    //define information current boleto
    let valueBoletoCurrent = responseBoleto.registros[0].valor;
    let idBoletoCurrent = responseBoleto.registros[0].id;
    let valueOpen = responseBoleto.registros[0].valor_aberto;
    let isLiberated = responseBoleto.registros[0].liberado;
    let status = responseBoleto.registros[0].status;
    let dataPay = responseBoleto.registros[0].data_vencimento;
    let numberDoc = responseBoleto.registros[0].documento;
    let valueOriginal = responseBoleto.registros[0].valor;
    let typeReceiv = responseBoleto.registros[0].tipo_recebimento;
    let idBook = responseBoleto.registros[0].id_carteira_cobranca;
    let idOut = responseBoleto.registros[0].id_saida;
    let openValue = responseBoleto.registros[0].valor_aberto;
    let previsao = responseBoleto.registros[0].previsao;
    let idFilial = responseBoleto.registros[0].filial_id;
    let obsBoleto = responseBoleto.registros[0].obs;

    // define lastdue with date due current
 
    let lastDueWhithCurretDatedue = defineLastDue(dataPay)
   
    //define total days in month with function daysInMonth
    let dateCurrent = new Date(dataPay);
    let year = dateCurrent.getFullYear();
    let month = dateCurrent.getMonth()+1 ; //28
    console.log("Aqui-->", month, year);
    let totalDaysInMonth = daysInMonth(month, year);

    //format date emission boleto
    let dateEmiss = responseBoleto.registros[0].data_emissao;
    let dayEmiss = dateEmiss.substring(8);
    let monthEmiss = dateEmiss.substring(5, 7);
    let yearEmiss = dateEmiss.substring(0, 4);
    dateEmiss = `${dayEmiss}/${monthEmiss}/${yearEmiss}`;

    //define due date current boleto
    let dateDue = responseBoleto.registros[0].data_vencimento;
    let dayDateDue = dateDue.substring(8)
    let monthDateDue = dateDue.substring(5, 7)
    monthDateDue = parseInt(monthDateDue)+1
    monthDateDue = monthDateDue.toString()
    if (monthDateDue.length == "1") {
        monthDateDue = `0${monthDateDue}`
    }
    let yearDateDue = dateDue.substring(0, 4);

    //verify if date due is weekend
    let dateDueVerify = `${yearDateDue}/${monthDateDue}/${dayDateDue}`;
    let verifyDate = new Date(dateDueVerify);
    let dayVerifyDate = verifyDate.getDay();
    if (dayVerifyDate == "6") {
        dayDateDue = parseInt(dayDateDue) + 2;
        dayDateDue = dayDateDue.toString();
    }
    if (dayVerifyDate == "0") {
        dayDateDue = parseInt(dayDateDue) + 1;
        dayDateDue = dayDateDue.toString();
    }
    dateDue = `${dayDateDue}/${monthDateDue}/${yearDateDue}`;

    // calcule difference between date pay and date current
    //define period pay
    let initPeriodPay = periodInitialPayment
    let finPeriodPay = periodFinalPayment
    let dayInitPeriodPay = initPeriodPay.substring(8, )
    let monthInitPeriodPay = initPeriodPay.substring(5, 7)
    let yearInitPeriodPay = initPeriodPay.substring(0, 4)
    let dayFinPeriodPay = finPeriodPay.substring(8);
    let monthFinPeriodPay = finPeriodPay.substring(5, 7);
    let yearFinPeriodPay = finPeriodPay.substring(0, 4);
    let formatInitPeriodPay = `${dayInitPeriodPay}/${monthInitPeriodPay}/${yearInitPeriodPay}`;

    //format date initPeriodPay to calculate total days would use
    let dateDueTodaysUsed = initPeriodPay;
    let dayDueTodaysUsed = dateDueTodaysUsed.substring(8);
    let monthDueTodaysUsed = dateDueTodaysUsed.substring(5, 7);
    let yearDueTodaysUsed = dateDueTodaysUsed.substring(0, 4);
    let formatTodaysUsed = `${yearDueTodaysUsed}-${monthDueTodaysUsed}-${dayDueTodaysUsed}`;

    // calcule total days would use
    let dateDueCalculedaysUsed = new Date(formatTodaysUsed);
    let currentDate = new Date()
    let daysUsed = currentDate - dateDueCalculedaysUsed;
    daysUsed = (daysUsed / 1000 / 60 / 60 / 24-1).toFixed();

    if(daysUsed < 0){
        daysUsed = daysUsed *  - 1
    }


    //define new obs boleto
    let finDataPeriodObs = "17/08/2023"//"{{datePreviousObs}}";
    let dayFinPeriodObs = finDataPeriodObs.substring(0, 2);
    let monthFinPeriodObs = finDataPeriodObs.substring(3, 5);
    let yearFinPeriodObs = finDataPeriodObs.substring(6);
    let finalDatePeriodObs = `${dayFinPeriodObs}/${monthFinPeriodObs}/${yearFinPeriodObs}`;
    let periodOldPlanObs = `Proporcional do plano: ${descriptioPlanCurrent} de ${formatInitPeriodPay} ate ${finalDatePeriodObs}`;
    let diffPeriodOldPlanObs = `Dif. proporcional de ${formatInitPeriodPay} ate ${finalDatePeriodObs}`;

    //calcule value proportional of the boleto
    let proportionalValue = ((valueBoletoCurrent / totalDaysInMonth) * daysUsed).toFixed(2);

    //calcule scm and sci current boleto
    let scmBoletoCurrent = (proportionalValue * 0.6).toFixed(2);
    let sciBoletoCurrent = (proportionalValue * 0.4).toFixed(2);

    //format text to ixc
    let scmBoletoCurrentComma = scmBoletoCurrent.toString();
    scmBoletoCurrentComma = replaceAll(scmBoletoCurrentComma, ".", ",");
    let sciBoletoCurrentComma = sciBoletoCurrent.toString();
    sciBoletoCurrentComma = replaceAll(sciBoletoCurrentComma, ".", ",");
    console.log({
        //variables test
        periodInitialPayment,
        initPeriodPay,
        periodFinalPayment,
        finPeriodPay,
        currentDate,
        daysUsed,
        formatTodaysUsed,
        dateDueCalculedaysUsed,
        totalDaysInMonth,
        proportionalValue,

        //variables used
        obsBoleto,
        valueOpen,
        numberDoc,
        dateEmiss,
        status,
        valueOriginal,
        isLiberated,
        dateDue,
        typeReceiv,
        idBook,
        idOut,
        openValue,
        previsao,
        idFilial,
        idBoletoCurrent,
        periodOldPlanObs,
        diffPeriodOldPlanObs,
        scmBoletoCurrentComma,
        scmBoletoCurrent,
        sciBoletoCurrentComma,
        sciBoletoCurrent,
    });
    return {
        //variables test
        periodInitialPayment,
        initPeriodPay,
        periodFinalPayment,
        finPeriodPay,
        currentDate,
        daysUsed,
        formatTodaysUsed,
        dateDueCalculedaysUsed,
        totalDaysInMonth,
        proportionalValue,

        //variables used
        obsBoleto,
        valueOpen,
        numberDoc,
        dateEmiss,
        status,
        valueOriginal,
        isLiberated,
        dateDue,
        typeReceiv,
        idBook,
        idOut,
        openValue,
        previsao,
        idFilial,
        idBoletoCurrent,
        periodOldPlanObs,
        diffPeriodOldPlanObs,
        scmBoletoCurrentComma,
        scmBoletoCurrent,
        sciBoletoCurrentComma,
        sciBoletoCurrent,
    }
//}

//define daysInMonth
function daysInMonth(month, year) {
    return new Date(year, month, 0).getDate();
}
//define replace all
function replaceAll(text, value, replacer) {
    while (text.includes(value)) {
        text = text.replace(value, replacer);
    }
    return text;
}
//define function to last due 
function defineLastDue(date) {
    let day = date.substring(8, )
    let year = date.substring(0, 4)
    let month = date.substring(5, 7)
    month = parseInt(month) - 1
    month = month.toString()
    if (month != 10 || month != 11 || month != 12) {
        month = `0${month}`
    }
    if (month == 0) {
        month = "12"
        year = parseInt(year) - 1
        year = year.toString()
    }
    let definedDateLastDue = `${year}-${month}-${day}`
    return definedDateLastDue
}