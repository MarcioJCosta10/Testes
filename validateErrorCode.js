//function run(ixcResponseBoleto) {
    var json = {
        "page": "1",
        "total": "2",
        "registros": [
            {
                "id_remessa": "0",
                "gateway_link": "",
                "nn_boleto": "",
                "boleto": "",
                "data_inicial": "2023-06-25",
                "data_final": "2023-07-24",
                "id": "1751166",
                "liberado": "S",
                "filial_id": "1",
                "status": "A",
                "data_emissao": "2023-07-04",
                "data_vencimento": "2023-07-25",
                "valor": "79.90",
                "obs": "de 25/06/2023 até 24/07/2023",
                "valor_recebido": "0.00",
                "valor_aberto": "79.90",
                "id_cliente": "42524",
                "pagamento_valor": "",
                "pagamento_data": "",
                "id_carteira_cobranca": "5",
                "credito_data": "",
                "baixa_data": "",
                "numero_parcela_recorrente": "21",
                "documento": "3859956",
                "id_saida": "3859956",
                "tipo_recebimento": "Boleto",
                "tipo_renegociacao": "",
                "valor_cancelado": "0.00",
                "data_cancelamento": "",
                "id_mot_cancelamento": "",
                "id_renegociacao": "",
                "id_cobranca": "419517",
                "previsao": "S",
                "id_renegociacao_novo": "",
                "libera_periodo": "N",
                "impresso": "S",
                "forma_recebimento": "",
                "arquivo_remessa_baixado": "",
                "nparcela": "1",
                "id_nota_gerada_opc4": "",
                "status_cobranca": "P",
                "tipo_cobranca": "I",
                "id_contrato_principal": "0",
                "id_contrato_avulso": "",
                "id_contrato": "66954",
                "id_nota_gerada": "3930565",
                "id_im_imovel": "",
                "parcela_proporcional": "N",
                "linha_digitavel": "34191090167511665025232303380003394220000007990",
                "duplicata": "",
                "tipo_pagamento_cartao": "",
                "id_sip": "",
                "titulo_protestado": "N",
                "desconto_condicional_valor": "",
                "gerencianet_token": "",
                "validade_desconto_condicional": "",
                "id_conta": "174",
                "motivo_alteracao": "",
                "id_remessa_alteracao": "",
                "cancelamento_id_operador": "",
                "baixa_id_operador": "",
                "titulo_importado": "N",
                "origem_importacao": "",
                "ultima_atualizacao": "2023-07-27 12:01:04",
                "aguardando_confirmacao_pagamento": "N",
                "parcelado_cartao": "N",
                "pix_txid": "",
                "id_nota_gerada_opc2": "3893482",
                "id_nota_gerada_opc3": "",
                "recebido_via_pix": "N"
            },
            {
                "id_remessa": "0",
                "gateway_link": "",
                "nn_boleto": "",
                "boleto": "",
                "data_inicial": "2023-07-25",
                "data_final": "2023-08-24",
                "id": "1791101",
                "liberado": "S",
                "filial_id": "1",
                "status": "A",
                "data_emissao": "2023-08-03",
                "data_vencimento": "2023-08-25",
                "valor": "79.90",
                "obs": "de 25/07/2023 até 24/08/2023",
                "valor_recebido": "0.00",
                "valor_aberto": "79.90",
                "id_cliente": "42524",
                "pagamento_valor": "",
                "pagamento_data": "",
                "id_carteira_cobranca": "5",
                "credito_data": "",
                "baixa_data": "",
                "numero_parcela_recorrente": "22",
                "documento": "3991010",
                "id_saida": "3991010",
                "tipo_recebimento": "Boleto",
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
                "id_contrato": "66954",
                "id_nota_gerada": "0",
                "id_im_imovel": "",
                "parcela_proporcional": "N",
                "linha_digitavel": "34191090167911014025232303380003194530000007990",
                "duplicata": "",
                "tipo_pagamento_cartao": "",
                "id_sip": "",
                "titulo_protestado": "N",
                "desconto_condicional_valor": "",
                "gerencianet_token": "",
                "validade_desconto_condicional": "",
                "id_conta": "174",
                "motivo_alteracao": "",
                "id_remessa_alteracao": "",
                "cancelamento_id_operador": "",
                "baixa_id_operador": "",
                "titulo_importado": "N",
                "origem_importacao": "",
                "ultima_atualizacao": "2023-08-08 12:12:22",
                "aguardando_confirmacao_pagamento": "N",
                "parcelado_cartao": "N",
                "pix_txid": "",
                "id_nota_gerada_opc2": "",
                "id_nota_gerada_opc3": "",
                "recebido_via_pix": "N"
            }
        ]
    }//JSON.parse(ixcResponseBoleto)

    let erroLinhaDigitavel = "Houve um erro ao gerar código de barras!";
    
    // Não há nenhum registro
    if (json.total == "0") {
        return "Não há boletos em aberto";
    }


    for (let i = 0; i < json.registros.length; i++) {
        if (json.registros[i].id_carteira_cobranca == "10" || json.registros[i].id_carteira_cobranca == "5") {
            return "Houve um erro ao gerar código de barras!";
        }
    }

    // Não há nenhum registro
    if (json.total == "0") {
        return "Não há boletos em aberto";
    }

    if (
        json.total != "1" &&
        json.total != "2" &&
        json.total != "3" &&
        json.total != "4" &&
        json.total != "5" &&
        json.total != "6" &&
        json.total != "7" &&
        json.total != "8" &&
        json.total != "9" &&
        json.total != "10" &&
        json.total != "11" &&
        json.total != "12"
    ) {
        return {
            message: "Existem mais de doze boletos em aberto",
            quantidadeBoleto: json.total,
        };
    }
    // Verifica se todos os boletos com remessa 0 são do GerenciaNet
    const carteirasGerenciaNet = ["15", "16"];
    for (let boleto in json.registros) {
        if (json.registros[boleto].id_remessa == "0" && carteirasGerenciaNet.indexOf(json.registros[boleto].id_carteira_cobranca) == -1) {
            json.registros.splice(boleto);
            json.total = parseInt(json.total) - 1;
        }
    }
    // Define erro ao gerar boleto caso não seja boleto da caeteira 15,16
    if (json.total == "0") return "Houve um erro ao gerar código de barras!";

    // Executa se cliente possui 01 boleto
    if (json.total == "1") {
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            valor: "R$" + json.registros[0].valor.replace(".", ","),
            vencimento: dataVencimento,
            codigo: linhaDigitavel,
            id: json.registros[0].id,
        };
        return boletos;
    } else if (json.total == "2") {
        // Executa se cliente possui 02 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
        };
        return boletos;
    } else if (json.total == "3") {
        // Executa se cliente possui 03 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
        };
        return boletos;
    } else if (json.total == "4") {
        // Executa se cliente possui 04 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
        };
        return boletos;
    } else if (json.total == "5") {
        // Executa se cliente possui 05 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Boleto 04
        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Boleto 05
        let dataVencimento05 = json.registros[4].data_vencimento.split("-");
        dataVencimento05 = dataVencimento05[2] + "/" + dataVencimento05[1] + "/" + dataVencimento05[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel5 = json.registros[4].linha_digitavel.length > 1 ? json.registros[4].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
            boleto05: {
                valor: "R$" + json.registros[4].valor.replace(".", ","),
                vencimento: dataVencimento05,
                codigo: linhaDigitavel5,
                id: json.registros[4].id,
            },
        };
        return boletos;
    } else if (json.total == "6") {
        // Executa se cliente possui 06 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Boleto 04
        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Boleto 05
        let dataVencimento05 = json.registros[4].data_vencimento.split("-");
        dataVencimento05 = dataVencimento05[2] + "/" + dataVencimento05[1] + "/" + dataVencimento05[0];

        // Boleto 06
        let dataVencimento06 = json.registros[5].data_vencimento.split("-");
        dataVencimento06 = dataVencimento06[2] + "/" + dataVencimento06[1] + "/" + dataVencimento06[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel5 = json.registros[4].linha_digitavel.length > 1 ? json.registros[4].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel6 = json.registros[5].linha_digitavel.length > 1 ? json.registros[5].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
            boleto05: {
                valor: "R$" + json.registros[4].valor.replace(".", ","),
                vencimento: dataVencimento05,
                codigo: linhaDigitavel5,
                id: json.registros[4].id,
            },
            boleto06: {
                valor: "R$" + json.registros[5].valor.replace(".", ","),
                vencimento: dataVencimento06,
                codigo: linhaDigitavel6,
                id: json.registros[5].id,
            },
        };
        return boletos;
    } else if (json.total == "7") {
        // Executa se cliente possui 07 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Boleto 04
        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Boleto 05
        let dataVencimento05 = json.registros[4].data_vencimento.split("-");
        dataVencimento05 = dataVencimento05[2] + "/" + dataVencimento05[1] + "/" + dataVencimento05[0];

        // Boleto 06
        let dataVencimento06 = json.registros[5].data_vencimento.split("-");
        dataVencimento06 = dataVencimento06[2] + "/" + dataVencimento06[1] + "/" + dataVencimento06[0];

        // Boleto 07
        let dataVencimento07 = json.registros[6].data_vencimento.split("-");
        dataVencimento07 = dataVencimento07[2] + "/" + dataVencimento07[1] + "/" + dataVencimento07[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel5 = json.registros[4].linha_digitavel.length > 1 ? json.registros[4].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel6 = json.registros[5].linha_digitavel.length > 1 ? json.registros[5].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel7 = json.registros[6].linha_digitavel.length > 1 ? json.registros[6].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
            boleto05: {
                valor: "R$" + json.registros[4].valor.replace(".", ","),
                vencimento: dataVencimento05,
                codigo: linhaDigitavel5,
                id: json.registros[4].id,
            },
            boleto06: {
                valor: "R$" + json.registros[5].valor.replace(".", ","),
                vencimento: dataVencimento06,
                codigo: linhaDigitavel6,
                id: json.registros[5].id,
            },
            boleto07: {
                valor: "R$" + json.registros[6].valor.replace(".", ","),
                vencimento: dataVencimento07,
                codigo: linhaDigitavel7,
                id: json.registros[6].id,
            },
        };
        return boletos;
    } else if (json.total == "8") {
        // Executa se cliente possui 08 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Boleto 04
        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Boleto 05
        let dataVencimento05 = json.registros[4].data_vencimento.split("-");
        dataVencimento05 = dataVencimento05[2] + "/" + dataVencimento05[1] + "/" + dataVencimento05[0];

        // Boleto 06
        let dataVencimento06 = json.registros[5].data_vencimento.split("-");
        dataVencimento06 = dataVencimento06[2] + "/" + dataVencimento06[1] + "/" + dataVencimento06[0];

        // Boleto 07
        let dataVencimento07 = json.registros[6].data_vencimento.split("-");
        dataVencimento07 = dataVencimento07[2] + "/" + dataVencimento07[1] + "/" + dataVencimento07[0];

        // Boleto 08
        let dataVencimento08 = json.registros[7].data_vencimento.split("-");
        dataVencimento08 = dataVencimento08[2] + "/" + dataVencimento08[1] + "/" + dataVencimento08[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel5 = json.registros[4].linha_digitavel.length > 1 ? json.registros[4].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel6 = json.registros[5].linha_digitavel.length > 1 ? json.registros[5].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel7 = json.registros[6].linha_digitavel.length > 1 ? json.registros[6].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel8 = json.registros[7].linha_digitavel.length > 1 ? json.registros[7].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
            boleto05: {
                valor: "R$" + json.registros[4].valor.replace(".", ","),
                vencimento: dataVencimento05,
                codigo: linhaDigitavel5,
                id: json.registros[4].id,
            },
            boleto06: {
                valor: "R$" + json.registros[5].valor.replace(".", ","),
                vencimento: dataVencimento06,
                codigo: linhaDigitavel6,
                id: json.registros[5].id,
            },
            boleto07: {
                valor: "R$" + json.registros[6].valor.replace(".", ","),
                vencimento: dataVencimento07,
                codigo: linhaDigitavel7,
                id: json.registros[6].id,
            },
            boleto08: {
                valor: "R$" + json.registros[7].valor.replace(".", ","),
                vencimento: dataVencimento08,
                codigo: linhaDigitavel8,
                id: json.registros[7].id,
            },
        };
        return boletos;
    } else if (json.total == "9") {
        // Executa se cliente possui 09 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Boleto 04
        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Boleto 05
        let dataVencimento05 = json.registros[4].data_vencimento.split("-");
        dataVencimento05 = dataVencimento05[2] + "/" + dataVencimento05[1] + "/" + dataVencimento05[0];

        // Boleto 06
        let dataVencimento06 = json.registros[5].data_vencimento.split("-");
        dataVencimento06 = dataVencimento06[2] + "/" + dataVencimento06[1] + "/" + dataVencimento06[0];

        // Boleto 07
        let dataVencimento07 = json.registros[6].data_vencimento.split("-");
        dataVencimento07 = dataVencimento07[2] + "/" + dataVencimento07[1] + "/" + dataVencimento07[0];

        // Boleto 08
        let dataVencimento08 = json.registros[7].data_vencimento.split("-");
        dataVencimento08 = dataVencimento08[2] + "/" + dataVencimento08[1] + "/" + dataVencimento08[0];

        // Boleto 09
        let dataVencimento09 = json.registros[8].data_vencimento.split("-");
        dataVencimento09 = dataVencimento09[2] + "/" + dataVencimento09[1] + "/" + dataVencimento09[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel5 = json.registros[4].linha_digitavel.length > 1 ? json.registros[4].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel6 = json.registros[5].linha_digitavel.length > 1 ? json.registros[5].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel7 = json.registros[6].linha_digitavel.length > 1 ? json.registros[6].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel8 = json.registros[7].linha_digitavel.length > 1 ? json.registros[7].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel9 = json.registros[8].linha_digitavel.length > 1 ? json.registros[8].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
            boleto05: {
                valor: "R$" + json.registros[4].valor.replace(".", ","),
                vencimento: dataVencimento05,
                codigo: linhaDigitavel5,
                id: json.registros[4].id,
            },
            boleto06: {
                valor: "R$" + json.registros[5].valor.replace(".", ","),
                vencimento: dataVencimento06,
                codigo: linhaDigitavel6,
                id: json.registros[5].id,
            },
            boleto07: {
                valor: "R$" + json.registros[6].valor.replace(".", ","),
                vencimento: dataVencimento07,
                codigo: linhaDigitavel7,
                id: json.registros[6].id,
            },
            boleto08: {
                valor: "R$" + json.registros[7].valor.replace(".", ","),
                vencimento: dataVencimento08,
                codigo: linhaDigitavel8,
                id: json.registros[7].id,
            },
            boleto09: {
                valor: "R$" + json.registros[8].valor.replace(".", ","),
                vencimento: dataVencimento09,
                codigo: linhaDigitavel9,
                id: json.registros[8].id,
            },
        };
        return boletos;
    } else if (json.total == "10") {
        // Executa se cliente possui 10 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Boleto 04
        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Boleto 05
        let dataVencimento05 = json.registros[4].data_vencimento.split("-");
        dataVencimento05 = dataVencimento05[2] + "/" + dataVencimento05[1] + "/" + dataVencimento05[0];

        // Boleto 06
        let dataVencimento06 = json.registros[5].data_vencimento.split("-");
        dataVencimento06 = dataVencimento06[2] + "/" + dataVencimento06[1] + "/" + dataVencimento06[0];

        // Boleto 07
        let dataVencimento07 = json.registros[6].data_vencimento.split("-");
        dataVencimento07 = dataVencimento07[2] + "/" + dataVencimento07[1] + "/" + dataVencimento07[0];

        // Boleto 08
        let dataVencimento08 = json.registros[7].data_vencimento.split("-");
        dataVencimento08 = dataVencimento08[2] + "/" + dataVencimento08[1] + "/" + dataVencimento08[0];

        // Boleto 09
        let dataVencimento09 = json.registros[8].data_vencimento.split("-");
        dataVencimento09 = dataVencimento09[2] + "/" + dataVencimento09[1] + "/" + dataVencimento09[0];

        // Boleto 10
        let dataVencimento10 = json.registros[9].data_vencimento.split("-");
        dataVencimento10 = dataVencimento10[2] + "/" + dataVencimento10[1] + "/" + dataVencimento10[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel5 = json.registros[4].linha_digitavel.length > 1 ? json.registros[4].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel6 = json.registros[5].linha_digitavel.length > 1 ? json.registros[5].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel7 = json.registros[6].linha_digitavel.length > 1 ? json.registros[6].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel8 = json.registros[7].linha_digitavel.length > 1 ? json.registros[7].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel9 = json.registros[8].linha_digitavel.length > 1 ? json.registros[8].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel10 = json.registros[9].linha_digitavel.length > 1 ? json.registros[9].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
            boleto05: {
                valor: "R$" + json.registros[4].valor.replace(".", ","),
                vencimento: dataVencimento05,
                codigo: linhaDigitavel5,
                id: json.registros[4].id,
            },
            boleto06: {
                valor: "R$" + json.registros[5].valor.replace(".", ","),
                vencimento: dataVencimento06,
                codigo: linhaDigitavel6,
                id: json.registros[5].id,
            },
            boleto07: {
                valor: "R$" + json.registros[6].valor.replace(".", ","),
                vencimento: dataVencimento07,
                codigo: linhaDigitavel7,
                id: json.registros[6].id,
            },
            boleto08: {
                valor: "R$" + json.registros[7].valor.replace(".", ","),
                vencimento: dataVencimento08,
                codigo: linhaDigitavel8,
                id: json.registros[7].id,
            },
            boleto09: {
                valor: "R$" + json.registros[8].valor.replace(".", ","),
                vencimento: dataVencimento09,
                codigo: linhaDigitavel9,
                id: json.registros[8].id,
            },
            boleto10: {
                valor: "R$" + json.registros[9].valor.replace(".", ","),
                vencimento: dataVencimento10,
                codigo: linhaDigitavel10,
                id: json.registros[9].id
            }
        }
        return boletos
    } else if (json.total == "11") {
        // Executa se cliente possui 11 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Boleto 04
        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Boleto 05
        let dataVencimento05 = json.registros[4].data_vencimento.split("-");
        dataVencimento05 = dataVencimento05[2] + "/" + dataVencimento05[1] + "/" + dataVencimento05[0];

        // Boleto 06
        let dataVencimento06 = json.registros[5].data_vencimento.split("-");
        dataVencimento06 = dataVencimento06[2] + "/" + dataVencimento06[1] + "/" + dataVencimento06[0];

        // Boleto 07
        let dataVencimento07 = json.registros[6].data_vencimento.split("-");
        dataVencimento07 = dataVencimento07[2] + "/" + dataVencimento07[1] + "/" + dataVencimento07[0];

        // Boleto 08
        let dataVencimento08 = json.registros[7].data_vencimento.split("-");
        dataVencimento08 = dataVencimento08[2] + "/" + dataVencimento08[1] + "/" + dataVencimento08[0];

        // Boleto 09
        let dataVencimento09 = json.registros[8].data_vencimento.split("-");
        dataVencimento09 = dataVencimento09[2] + "/" + dataVencimento09[1] + "/" + dataVencimento09[0];

        // Boleto 10
        let dataVencimento10 = json.registros[9].data_vencimento.split("-");
        dataVencimento10 = dataVencimento10[2] + "/" + dataVencimento10[1] + "/" + dataVencimento10[0];

        // Boleto 11
        let dataVencimento11 = json.registros[10].data_vencimento.split("-");
        dataVencimento11 = dataVencimento11[2] + "/" + dataVencimento11[1] + "/" + dataVencimento11[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel5 = json.registros[4].linha_digitavel.length > 1 ? json.registros[4].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel6 = json.registros[5].linha_digitavel.length > 1 ? json.registros[5].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel7 = json.registros[6].linha_digitavel.length > 1 ? json.registros[6].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel8 = json.registros[7].linha_digitavel.length > 1 ? json.registros[7].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel9 = json.registros[8].linha_digitavel.length > 1 ? json.registros[8].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel10 = json.registros[9].linha_digitavel.length > 1 ? json.registros[9].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel11 = json.registros[10].linha_digitavel.length > 1 ? json.registros[10].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
            boleto05: {
                valor: "R$" + json.registros[4].valor.replace(".", ","),
                vencimento: dataVencimento05,
                codigo: linhaDigitavel5,
                id: json.registros[4].id,
            },
            boleto06: {
                valor: "R$" + json.registros[5].valor.replace(".", ","),
                vencimento: dataVencimento06,
                codigo: linhaDigitavel6,
                id: json.registros[5].id,
            },
            boleto07: {
                valor: "R$" + json.registros[6].valor.replace(".", ","),
                vencimento: dataVencimento07,
                codigo: linhaDigitavel7,
                id: json.registros[6].id,
            },
            boleto08: {
                valor: "R$" + json.registros[7].valor.replace(".", ","),
                vencimento: dataVencimento08,
                codigo: linhaDigitavel8,
                id: json.registros[7].id,
            },
            boleto09: {
                valor: "R$" + json.registros[8].valor.replace(".", ","),
                vencimento: dataVencimento09,
                codigo: linhaDigitavel9,
                id: json.registros[8].id,
            },
            boleto10: {
                valor: "R$" + json.registros[9].valor.replace(".", ","),
                vencimento: dataVencimento10,
                codigo: linhaDigitavel10,
                id: json.registros[9].id,
            },
            boleto11: {
                valor: "R$" + json.registros[10].valor.replace(".", ","),
                vencimento: dataVencimento11,
                codigo: linhaDigitavel11,
                id: json.registros[10].id,
            },
        };
        return boletos;
    } else if (json.total == "12") {
        // Executa se cliente possui 12 boletos
        // Boleto 01
        // Formato YYYY-MM-DD para DD/MM/YYYY
        let dataVencimento = json.registros[0].data_vencimento.split("-");
        dataVencimento = dataVencimento[2] + "/" + dataVencimento[1] + "/" + dataVencimento[0];

        // Boleto 02
        let dataVencimento02 = json.registros[1].data_vencimento.split("-");
        dataVencimento02 = dataVencimento02[2] + "/" + dataVencimento02[1] + "/" + dataVencimento02[0];

        // Boleto 03
        let dataVencimento03 = json.registros[2].data_vencimento.split("-");
        dataVencimento03 = dataVencimento03[2] + "/" + dataVencimento03[1] + "/" + dataVencimento03[0];

        // Boleto 04
        let dataVencimento04 = json.registros[3].data_vencimento.split("-");
        dataVencimento04 = dataVencimento04[2] + "/" + dataVencimento04[1] + "/" + dataVencimento04[0];

        // Boleto 05
        let dataVencimento05 = json.registros[4].data_vencimento.split("-");
        dataVencimento05 = dataVencimento05[2] + "/" + dataVencimento05[1] + "/" + dataVencimento05[0];

        // Boleto 06
        let dataVencimento06 = json.registros[5].data_vencimento.split("-");
        dataVencimento06 = dataVencimento06[2] + "/" + dataVencimento06[1] + "/" + dataVencimento06[0];

        // Boleto 07
        let dataVencimento07 = json.registros[6].data_vencimento.split("-");
        dataVencimento07 = dataVencimento07[2] + "/" + dataVencimento07[1] + "/" + dataVencimento07[0];

        // Boleto 08
        let dataVencimento08 = json.registros[7].data_vencimento.split("-");
        dataVencimento08 = dataVencimento08[2] + "/" + dataVencimento08[1] + "/" + dataVencimento08[0];

        // Boleto 09
        let dataVencimento09 = json.registros[8].data_vencimento.split("-");
        dataVencimento09 = dataVencimento09[2] + "/" + dataVencimento09[1] + "/" + dataVencimento09[0];

        // Boleto 10
        let dataVencimento10 = json.registros[9].data_vencimento.split("-");
        dataVencimento10 = dataVencimento10[2] + "/" + dataVencimento10[1] + "/" + dataVencimento10[0];

        // Boleto 11
        let dataVencimento11 = json.registros[10].data_vencimento.split("-");
        dataVencimento11 = dataVencimento11[2] + "/" + dataVencimento11[1] + "/" + dataVencimento11[0];

        // Boleto 12
        let dataVencimento12 = json.registros[11].data_vencimento.split("-");
        dataVencimento12 = dataVencimento12[2] + "/" + dataVencimento12[1] + "/" + dataVencimento12[0];

        // Linha digitavel
        let linhaDigitavel = json.registros[0].linha_digitavel.length > 1 ? json.registros[0].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel2 = json.registros[1].linha_digitavel.length > 1 ? json.registros[1].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel3 = json.registros[2].linha_digitavel.length > 1 ? json.registros[2].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel4 = json.registros[3].linha_digitavel.length > 1 ? json.registros[3].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel5 = json.registros[4].linha_digitavel.length > 1 ? json.registros[4].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel6 = json.registros[5].linha_digitavel.length > 1 ? json.registros[5].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel7 = json.registros[6].linha_digitavel.length > 1 ? json.registros[6].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel8 = json.registros[7].linha_digitavel.length > 1 ? json.registros[7].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel9 = json.registros[8].linha_digitavel.length > 1 ? json.registros[8].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel10 = json.registros[9].linha_digitavel.length > 1 ? json.registros[9].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel11 = json.registros[10].linha_digitavel.length > 1 ? json.registros[10].linha_digitavel : erroLinhaDigitavel;
        let linhaDigitavel12 = json.registros[11].linha_digitavel.length > 1 ? json.registros[12].linha_digitavel : erroLinhaDigitavel;

        let boletos = {
            quantidadeBoleto: json.total,
            boleto01: {
                valor: "R$" + json.registros[0].valor.replace(".", ","),
                vencimento: dataVencimento,
                codigo: linhaDigitavel,
                id: json.registros[0].id,
            },
            boleto02: {
                valor: "R$" + json.registros[1].valor.replace(".", ","),
                vencimento: dataVencimento02,
                codigo: linhaDigitavel2,
                id: json.registros[1].id,
            },
            boleto03: {
                valor: "R$" + json.registros[2].valor.replace(".", ","),
                vencimento: dataVencimento03,
                codigo: linhaDigitavel3,
                id: json.registros[2].id,
            },
            boleto04: {
                valor: "R$" + json.registros[3].valor.replace(".", ","),
                vencimento: dataVencimento04,
                codigo: linhaDigitavel4,
                id: json.registros[3].id,
            },
            boleto05: {
                valor: "R$" + json.registros[4].valor.replace(".", ","),
                vencimento: dataVencimento05,
                codigo: linhaDigitavel5,
                id: json.registros[4].id,
            },
            boleto06: {
                valor: "R$" + json.registros[5].valor.replace(".", ","),
                vencimento: dataVencimento06,
                codigo: linhaDigitavel6,
                id: json.registros[5].id,
            },
            boleto07: {
                valor: "R$" + json.registros[6].valor.replace(".", ","),
                vencimento: dataVencimento07,
                codigo: linhaDigitavel7,
                id: json.registros[6].id,
            },
            boleto08: {
                valor: "R$" + json.registros[7].valor.replace(".", ","),
                vencimento: dataVencimento08,
                codigo: linhaDigitavel8,
                id: json.registros[7].id,
            },
            boleto09: {
                valor: "R$" + json.registros[8].valor.replace(".", ","),
                vencimento: dataVencimento09,
                codigo: linhaDigitavel9,
                id: json.registros[8].id,
            },
            boleto10: {
                valor: "R$" + json.registros[9].valor.replace(".", ","),
                vencimento: dataVencimento10,
                codigo: linhaDigitavel10,
                id: json.registros[9].id,
            },
            boleto11: {
                valor: "R$" + json.registros[10].valor.replace(".", ","),
                vencimento: dataVencimento11,
                codigo: linhaDigitavel11,
                id: json.registros[10].id,
            },
            boleto12: {
                valor: "R$" + json.registros[11].valor.replace(".", ","),
                vencimento: dataVencimento12,
                codigo: linhaDigitavel12,
                id: json.registros[11].id,
            },
        };
        return boletos;
    } else return "Não há boletos em aberto";
//}