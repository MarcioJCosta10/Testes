      let contractNumberWatch = "75282"
      let allContractsBefore = [{"id":"80548","plan":"1 COMBO MULTI 50 Promocional","status":"active","hasWatch":true},{"id":"75282","plan":"1 MULTI 50","status":"active"}]
      let allContracts = allContractsBefore.filter(function (el) {
        return el.id == contractNumberWatch})
      let response = {"page":"1","total":"1","registros":[{"id_instalador":"0","indicacao_contrato_id":"0","opcoes_de_bloqueio":"","opcoes_de_suspensao":"","id_indexador_reajuste":"0","opcoes_suspensao_temporaria":"","data_suspensao_contrato":"","dica_data_base":"","desistencia":"","data_desistencia":"0000-00-00","motivo_desistencia":"0","obs_desistencia":"","obs_contrato":"","alerta_contrato":"","id":"75282","id_filial":"1","status":"A","status_internet":"A","id_cliente":"13203","data_ativacao":"2022-10-28","data":"2022-10-28","data_renovacao":"2022-01-01","id_vd_contrato":"52","bloqueio_automatico":"S","tipo":"I","imp_carteira":"","contrato":"1 MULTI 50","id_tipo_contrato":"25","id_carteira_cobranca":"16","pago_ate_data":"0009-01-02","status_velocidade":"N","id_vendedor":"21","comissao":"0.00","nao_avisar_ate":"2022-01-01","nao_bloquear_ate":"2022-01-01","tipo_doc_opc":"637","id_tipo_documento":"501","aviso_atraso":"S","tipo_doc_opc2":"750","tipo_doc_opc3":"702","obs":"","tipo_doc_opc4":"642","id_modelo":"24","desbloqueio_confianca":"N","cc_previsao":"P","desbloqueio_confianca_ativo":"N","data_negativacao":"0000-00-00","data_acesso_desativado":"0000-00-00","motivo_cancelamento":"0","data_cancelamento":"0000-00-00","desconto_fidelidade":"0.00","obs_cancelamento":"","id_vendedor_ativ":"0","fidelidade":"12","taxa_improdutiva":"0.000","id_responsavel":"0","taxa_instalacao":"0.00","dt_ult_bloq_auto":"0007-05-02","dt_ult_bloq_manual":"0000-00-00","dt_ult_des_bloq_conf":"0000-00-00","dt_ult_ativacao":"2022-11-03","dt_ult_finan_atraso":"0000-00-00","tipo_cobranca":"P","dt_utl_negativacao":"0000-00-00","data_cadastro_sistema":"0000-00-00","ultima_atualizacao":"2022-11-04 13:38:25","endereco":"Estrada dos Fischer S","protocolo_negativacao":"","numero":"980","bairro":"Jardim Sandra","complemento":"","descricao_aux_plano_venda":"","cidade":"3410","avalista_1":"0","avalista_2":"0","renovacao_automatica":"N","motivo_inclusao":"I","liberacao_bloqueio_manual":"P","contrato_suspenso":"N","imp_importacao":"","imp_rede":"","imp_bkp":"","imp_treinamento":"","imp_status":"","imp_obs":"","imp_realizado":"","imp_motivo":"","imp_inicial":"0000-00-00","imp_final":"0000-00-00","ativacao_numero_parcelas":"","ativacao_vencimentos":"","ativacao_valor_parcela":"0.00","id_tipo_doc_ativ":"501","id_produto_ativ":"0","id_cond_pag_ativ":"0","endereco_padrao_cliente":"N","cep":"06719-400","referencia":"","id_condominio":"190","nf_info_adicionais":"","assinatura_digital":"P","tipo_produtos_plano":"P","bloco":"F","apartamento":"0","latitude":"","longitude":"","num_parcelas_atraso":"0","dt_ult_desiste":"0000-00-00","id_contrato_principal":"0","gerar_finan_assin_digital_contrato":"P","credit_card_recorrente_token":"","credit_card_recorrente_bandeira_cartao":"","id_motivo_negativacao":"0","obs_negativacao":"","restricao_auto_desbloqueio":"S","motivo_restricao_auto_desbloq":"O desbloqueio de confian\u00e7a n\u00e3o est\u00e1 dispon\u00edvel para o contrato 75282, este recurso foi usado no dia 28\/06\/2022 e n\u00e3o foi realizado o pagamento at\u00e9 o dia 01\/07\/2022, este recurso ser\u00e1 habilitado novamente quando o t\u00edtulo que vence ap\u00f3s o dia 12\/08\/2022 for pago.","nao_susp_parc_ate":"0007-01-02","liberacao_suspensao_parcial":"P","utilizando_auto_libera_susp_parc":"N","restricao_auto_libera_susp_parcial":"N","motivo_restri_auto_libera_parc":"","data_inicial_suspensao":"0000-00-00","data_final_suspensao":"0000-00-00","data_retomada_contrato":"0000-00-00","dt_ult_liberacao_susp_parc":"0000-00-00"}]}
      
      let idFilial = response.registros[0].id_filial
      let descriptioPlanCurrent = response.registros[0].contrato
      let idContractCurrent = response.registros[0].id_modelo

      let baseDateCurrent = response.registros[0].data
      let dayBasedate = baseDateCurrent.substring(8, )
      let monthBaseDate = baseDateCurrent.substring(5, 7)
      let yearBaseDate = baseDateCurrent.substring(0, 4)
      baseDateCurrent = `${dayBasedate}/${monthBaseDate}/${yearBaseDate}`

      let paidUntilCurrent = response.registros[0].pago_ate_data
      let dayPaidUntil = paidUntilCurrent.substring(8, )
      let monthPaidUntil = paidUntilCurrent.substring(5, 7)
      let yearPaidUntil = paidUntilCurrent.substring(0, 4)
      paidUntilCurrent = `${dayPaidUntil}-${monthPaidUntil}-${yearPaidUntil}`

      let dateRenovationCurrent = response.registros[0].data_renovacao

      let dayDateRenovationCurrent = dateRenovationCurrent.substring(8, )
      let monthDateRenovationCurrent = dateRenovationCurrent.substring(5, 7)
      let yearDateRenovationCurrent = dateRenovationCurrent.substring(0, 4)
      dateRenovationCurrent = `${dayDateRenovationCurrent}-${monthDateRenovationCurrent}-${yearDateRenovationCurrent}`

      let varAlterarPlan = "COMBO MULTI 150"
      let planCurrent
      let valueCurrent
      let newPlan
      let newValue
      let idPlan
      let descNewPlan
      let valuePlanCurrent = [
          {
              "1 MULTI 50": { "valor": "R$ 79,90", "velocidade": "50 Mb" },
              "1 MULTI 100": { "valor": "R$ 99,90", "velocidade": "100 Mb" },
              "1 MULTI 200": { "valor": "R$ 129,90", "velocidade": "200 Mb" },
              "2 MULTI 50": { "valor": "R$ 79,90", "velocidade": "50 Mb" },
              "2 MULTI 100": { "valor": "R$ 99,90", "velocidade": "100 Mb" },
              "2 MULTI 200": { "valor": "R$ 129,90", "velocidade": "200 Mb" }
          }
      ]
      //filial1
      if (idFilial == 1) {
          var valueNewPlan = [
              {
                  "COMBO MULTI 50": { "valor": "R$ 79,99", "velocidade": "50 Mb", "idPlan": 58, "descNewPlan": "1 COMBO MULTI 50 Promocional" },
                  "COMBO MULTI 150": { "valor": "R$ 99,99", "velocidade": "150 Mb", "idPlan": 53, "descNewPlan": "1 COMBO MULTI 150 Promocional" },
                  "COMBO MULTI 300": { "valor": "R$ 129,99", "velocidade": "300 Mb", "idPlan": 62, "descNewPlan": "1 COMBO MULTI 300 Promocional" },
                  "COMBO MULTI 500": { "valor": "R$ 199,99", "velocidade": "500 Mb", "idPlan": 81, "descNewPlan": "1 COMBO MULTI 500 Promocional + Locacao" },
                  "COMBO MULTI 50 + FONE": { "valor": "R$ 114,89", "velocidade": "50 Mb + FONE", "idPlan": 58, "descNewPlan": "1 COMBO MULTI 50 Promocional" },
                  "COMBO MULTI 150 + FONE": { "valor": "R$ 134,89", "velocidade": "150 Mb + FONE", "idPlan": 53, "descNewPlan": "1 COMBO MULTI 150 Promocional" },
                  "COMBO MULTI 300 + FONE": { "valor": "R$ 164,89", "velocidade": "300 Mb + FONE", "idPlan": 62, "descNewPlan": "1 COMBO MULTI 300 Promocional" },
                  "COMBO MULTI 500 + FONE": { "valor": "R$ 234,89", "velocidade": "500 Mb + FONE", "idPlan": 81, "descNewPlan": "1 COMBO MULTI 500 Promocional + Locacao" }
              }
          ]

      }
      //filial2
      if (idFilial == 2) {
          var valueNewPlan = [
              {
                  "COMBO MULTI 50": { "valor": "R$ 79,99", "velocidade": "50 Mb", "idPlan": 60, "descNewPlan": "2 COMBO MULTI 50 Promocional" },
                  "COMBO MULTI 150": { "valor": "R$ 99,99", "velocidade": "150 Mb", "idPlan": 56, "descNewPlan": "2 COMBO MULTI 150 Promocional" },
                  "COMBO MULTI 300": { "valor": "R$ 129,99", "velocidade": "300 Mb", "idPlan": 64, "descNewPlan": "2 COMBO MULTI 300 Promocional" },
                  "COMBO MULTI 500": { "valor": "R$ 199,99", "velocidade": "500 Mb", "idPlan": 82, "descNewPlan": "2 COMBO MULTI 500 Promocional + Locacao" },
                  "COMBO MULTI 50 + FONE": { "valor": "R$ 114,89", "velocidade": "50 Mb + FONE", "idPlan": 60, "descNewPlan": "2 COMBO MULTI 50 Promocional" },
                  "COMBO MULTI 150 + FONE": { "valor": "R$ 134,89", "velocidade": "150 Mb + FONE", "idPlan": 56, "descNewPlan": "2 COMBO MULTI 150 Promocional" },
                  "COMBO MULTI 300 + FONE": { "valor": "R$ 164,89", "velocidade": "300 Mb + FONE", "idPlan": 64, "descNewPlan": "2 COMBO MULTI 300 Promocional" },
                  "COMBO MULTI 500 + FONE": { "valor": "R$ 234,89", "velocidade": "500 Mb + FONE", "idPlan": 82, "descNewPlan": "2 COMBO MULTI 500 Promocional + Locacao" }
              }
          ]
      }

      for (let i = 0; i < allContracts.length; i++) {
          if ((contractNumberWatch == allContracts[i].id &&
              (allContracts[i].plan == '1 MULTI 50') |
              (allContracts[i].plan == '2 MULTI 50') |
              (allContracts[i].plan == '1 MULTI 100') |
              (allContracts[i].plan == '2 MULTI 100') |
              (allContracts[i].plan == '1 MULTI 200') |
              (allContracts[i].plan == '2 MULTI 200')
          )) {
              planCurrent = valuePlanCurrent[0][allContracts[0].plan].velocidade
              valueCurrent = valuePlanCurrent[0][allContracts[0].plan].valor
              newPlan = valueNewPlan[0][varAlterarPlan].velocidade
              newValue = valueNewPlan[0][varAlterarPlan].valor
              idPlan = valueNewPlan[0][varAlterarPlan].idPlan.toFixed()
              descNewPlan = valueNewPlan[0][varAlterarPlan].descNewPlan
          }
      }
      console.log({
          descriptioPlanCurrent,
          planCurrent,
          valueCurrent,
          newPlan,
          newValue,
          idPlan,
          descNewPlan,
          idContractCurrent,
          baseDateCurrent,
          paidUntilCurrent,
          dateRenovationCurrent

      })
     
      
        