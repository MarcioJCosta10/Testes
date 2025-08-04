
//function run(validText, ixcDadosBoleto, ixccnpjcpfpuro, validText2, ixcDadosTitular) {
    //try {
      //text read by removing the char of code
      let textRead = "«santandervv)pagamentrealizadcmsucessfrmadepagamentdébitemcntaagéncia/cntacrrente0150/000010197996cdigdebarras36490000350003154820900001452713700000000007990datadevenciment25/07/2023pagament05/09/2023bancvalrnminalrs7990encargsr$270descntsrs000valrpagrs8260nmedbeneficiarinmultifibratelecmunicacaltdadcumentdbeneficiari030799717000106nmedbeneficiarifinalnmultifibratelecmunicacaltdadcumentdbeneficiarifinal30799717/000106nmedpagadrmarlucemuravianadcumentdpagadr33679121822nmedpagadrfinalalanmaxgncalvesdrnelasdcumentdpagadrfinal32835807829datadatransaga05/09/2023152247autenticagabancariambb356c87a363499c10c2c4centraldeatendimentsantander40043535(capitaiseregidesmetrplitanas)08007023535(demaislcalidades)sac08007627777uvidria08007260322"//validText
      let textRead2 = "«santandervv)pagamentorealizadocomsucessoformadepagamentodébitoemcontaagéncia/contacorrente0150/000010197996codigodebarras36490000350003154820900001452713700000000007990datadevencimento25/07/2023pagamento05/09/2023bancovalornominalrs7990encargosr$270descontosrs000valorpagors8260nomedobeneficiarionmultifibratelecomunicacaoltdadocumentodobeneficiario030799717000106nomedobeneficiariofinalnmultifibratelecomunicacaoltdadocumentodobeneficiariofinal30799717/000106nomedopagadormarlucemouravianadocumentodopagador33679121822nomedopagadorfinalalanmaxgoncalvesdornelasdocumentodopagadorfinal32835807829datadatransagao05/09/2023152247autenticagaobancariambb356c87a363499c10c2c4centraldeatendimentosantander40043535(capitaiseregidesmetropolitanas)08007023535(demaislocalidades)sac08007627777ouvidoria08007260322"//validText2
      let responseDadosBoleto = {
        "quantidadeBoleto": "1",
        "valor": "R$29,33",
        "vencimento": "10/07/2023",
        "codigo": "36490.00043 00031.548209 00001.431246 3 00000000002933",
        "id": "1758477"
    }//JSON.parse(ixcDadosBoleto)
      let cpfClient = 33549548842
      let dataUser = {
        "senha": "5451ee120af0a4d7c82f0986bb523037",
        "acesso_automatico_central": "P",
        "alterar_senha_primeiro_acesso": "P",
        "senha_hotsite_md5": "S",
        "indicado_por": "0",
        "ativo": "S",
        "id": "22514",
        "grau_satisfacao": "",
        "razao": "Joyce dos Nascimento Alves",
        "fantasia": "Joyce dos Nascimento Alves",
        "cnpj_cpf": "335.495.488-42",
        "ie_identidade": "414074890",
        "data_cadastro": "2019-07-09",
        "uf": "4",
        "crm": "N",
        "endereco": "Rua Miramar",
        "cidade": "3410",
        "cond_pagamento": "1",
        "bairro": "Recanto Arco Verde",
        "fone": "",
        "numero": "132",
        "cep": "06700-525",
        "filial_id": "1",
        "contato": "",
        "latitude": "-23.6127746",
        "longitude": "-46.9380275",
        "id_conta": "19874",
        "hotsite_email": "33549548842",
        "email": "joycenascimento686@gmail.com",
        "obs": "Codigo SN:&nbsp;48575443C7AE10B9Porta OLT: 01812Caixa Herm?tica: PRIM?RIA 21Porta Spliter: PORTA 09ONUONT: 01812_72Switch:&nbsp;20.0022.45ONU HWTC",
        "id_tipo_cliente": "0",
        "id_candato_tipo": "0",
        "tipo_pessoa": "F",
        "telefone_comercial": "",
        "telefone_celular": "(11) 97509-6740",
        "referencia": "",
        "complemento": "",
        "id_condominio": "0",
        "ramal": "",
        "data_nascimento": "0000-00-00",
        "participa_cobranca": "S",
        "num_dias_cob": "0",
        "tabela_preco": "0",
        "id_vendedor": "0",
        "bloco": "",
        "isuf": "",
        "apartamento": "",
        "tipo_assinante": "3",
        "idx": "0",
        "skype": "",
        "whatsapp": "",
        "id_perfil": "0",
        "id_concorrente": "0",
        "hotsite_acesso": "2",
        "responsavel": "0",
        "status_prospeccao": "V",
        "estado_civil": "",
        "crm_data_vencemos": "2022-10-07",
        "ativo_serasa": "2",
        "iss_classificacao_padrao": "99",
        "rg_orgao_emissor": "",
        "ultima_atualizacao": "2023-06-29 15:59:01",
        "nacionalidade": "Brasileiro",
        "deb_automatico": "",
        "deb_agencia": "",
        "deb_conta": "",
        "alerta": "PRODUTO EM COMODATO:  ",
        "endereco_cob": "",
        "numero_cob": "",
        "bairro_cob": "",
        "cidade_cob": "0",
        "uf_cob": "0",
        "cep_cob": "",
        "referencia_cob": "",
        "complemento_cob": "",
        "profissao": "",
        "id_operadora_celular": "0",
        "participa_pre_cobranca": "S",
        "cob_envia_email": "S",
        "cob_envia_sms": "S",
        "contribuinte_icms": "N",
        "Sexo": "F",
        "nome_pai": "",
        "nome_mae": "",
        "quantidade_dependentes": "0",
        "nome_conjuge": "",
        "fone_conjuge": "",
        "cpf_conjuge": "",
        "rg_conjuge": "",
        "data_nascimento_conjuge": "0000-00-00",
        "moradia": "",
        "nome_contador": "",
        "telefone_contador": "",
        "ref_com_empresa1": "",
        "ref_com_empresa2": "",
        "ref_com_fone1": "",
        "ref_com_fone2": "",
        "ref_pes_nome1": "",
        "ref_pes_nome2": "",
        "ref_pes_fone1": "",
        "ref_pes_fone2": "",
        "emp_empresa": "",
        "emp_cnpj": "",
        "emp_cep": "",
        "emp_endereco": "",
        "emp_cidade": "0",
        "emp_fone": "",
        "emp_cargo": "",
        "emp_remuneracao": "0.00",
        "emp_data_admissao": "0000-00-00",
        "website": "",
        "orgao_publico": "N",
        "pipe_id_organizacao": "0",
        "im": "",
        "cif": "",
        "tipo_cliente_scm": "01",
        "pis_retem": "N",
        "cofins_retem": "N",
        "csll_retem": "N",
        "irrf_retem": "N",
        "nascimento_mae": "0000-00-00",
        "nascimento_pai": "0000-00-00",
        "identidade_mae": "",
        "identidade_pai": "",
        "cpf_mae": "",
        "cpf_pai": "",
        "inscricao_municipal": "",
        "nome_representante_1": "",
        "nome_representante_2": "",
        "cpf_representante_1": "",
        "cpf_representante_2": "",
        "identidade_representante_1": "",
        "identidade_representante_2": "",
        "codigo_operacao": "0",
        "convert_cliente_forn": "N",
        "tipo_pessoa_titular_conta": "F",
        "cnpj_cpf_titular_conta": "",
        "crm_data_perdemos": "0000-00-00",
        "crm_data_sem_viabilidade": "0000-00-00",
        "crm_data_sem_porta_disponivel": "0000-00-00",
        "crm_data_abortamos": "0000-00-00",
        "crm_data_negociando": "0000-00-00",
        "crm_data_apresentando": "0000-00-00",
        "crm_data_sondagem": "0000-00-00",
        "crm_data_novo": "0000-00-00",
        "atualizar_cadastro_galaxPay": "S",
        "foto_cartao": "",
        "cli_desconta_iss_retido_total": "N",
        "cidade_naturalidade": "0",
        "cadastrado_via_viabilidade": "",
        "tipo_localidade": "U",
        "facebook": "",
        "id_campanha": "0"
    }//JSON.parse(ixcDadosTitular)
      let nameUser = dataUser.razao.replaceAll(" ", "").toLowerCase();
      var properties = Object.keys(responseDadosBoleto);
      var newObject = { "boletos": [] };
      var dadosBoleto;
  
      if (responseDadosBoleto.quantidadeBoleto == 1 || responseDadosBoleto.quantidadeBoleto == "1") {
        newObject.boletos.valor = responseDadosBoleto.valor;
        newObject.boletos.vencimento = responseDadosBoleto.vencimento;
        newObject.boletos.codigo = responseDadosBoleto.codigo;
        newObject.boletos.id = responseDadosBoleto.id;
        dadosBoleto = newObject;
  
        let erCnpj = new RegExp(/10958040[\/]?000102/)
        let resultErCnpj = erCnpj.test(textRead)
  
        let erCnpj2 = new RegExp(/30799717[\/]?000106/)
        let resultErCnpj2 = erCnpj2.test(textRead)
  
  
        let erCpf = new RegExp(cpfClient)
        let resultErCpf = erCpf.test(textRead)
  
  
        let code = dadosBoleto.boletos.codigo;
        code = replaceAll(code, " ", "");
        code = replaceAll(code, ".", "");
  
        let removeOneZero1 = replaceOne(code, "0", "");
        let er1 = new RegExp(code);
        let result1 = er1.test(textRead);
  
        let erRemoveOneZero1 = new RegExp(removeOneZero1);
        let resultRemoveOneZero1 = erRemoveOneZero1.test(textRead);
  
        let dateDue01 = dadosBoleto.boletos.vencimento;
        let erDateDue01 = new RegExp(dateDue01);
        let resultDateDue01 = erDateDue01.test(textRead);
        let newDateDue01 = formatDate(dateDue01);
        let erNewDateDue01 = new RegExp(newDateDue01);
        let resultNewDateDue01 = erNewDateDue01.test(textRead);
  
        let erNameUser = new RegExp(nameUser)
        let resultNameUser = erNameUser.test(textRead2)
  
  
        control = {
          result1: result1,
          resultRemoveOneZero1: resultRemoveOneZero1,
          resultDateDue01: resultDateDue01,
          resultNewDateDue01: resultNewDateDue01,
          resultErCnpj: resultErCnpj,
          resultErCpf: resultErCpf,
          resultErCnpj2: resultErCnpj2,
          resultNameUser: resultNameUser
  
        };
        console.log(control);
        return control;
      }
  
      if (responseDadosBoleto.quantidadeBoleto > 1) {
  
        var properties = Object.keys(responseDadosBoleto);
        var newObject = { "boletos": [] };
  
        for (let k = 1; k < properties.length; k++) {
          newObject.boletos.push(responseDadosBoleto[properties[k]]);
        }
  
        dadosBoleto = newObject;
        var control = [];
  
        for (let l = 0; l < dadosBoleto.boletos.length; l++) {
          let code = dadosBoleto.boletos[l].codigo;
          code = replaceAll(code, " ", "");
          code = replaceAll(code, ".", "");
          let removeOneZero1 = replaceOne(code, "0", "");
  
          let er1 = new RegExp(code);
          let result1 = er1.test(textRead);
          let erRemoveOneZero1 = new RegExp(removeOneZero1);
          let resultRemoveOneZero1 = erRemoveOneZero1.test(textRead);
  
          let dateDue01 = dadosBoleto.boletos[l].vencimento;
          let erDateDue01 = new RegExp(dateDue01);
          let resultDateDue01 = erDateDue01.test(textRead);
          let newDateDue01 = formatDate(dateDue01);
          let erNewDateDue01 = new RegExp(newDateDue01);
          let resultNewDateDue01 = erNewDateDue01.test(textRead);
  
          let erCnpj = new RegExp(/10958040[\/]?0001[-]?02/)
          let resultErCnpj = erCnpj.test(textRead)
  
          let erCnpj2 = new RegExp(/30799717[\/]?000106/)
          let resultErCnpj2 = erCnpj2.test(textRead)
  
          let erCpf = new RegExp(cpfClient)
          let resultErCpf = erCpf.test(textRead)
          let erNameUser = new RegExp(nameUser)
          let resultNameUser = erNameUser.test(textRead2)
  
          control.push({
            result1: result1,
            resultRemoveOneZero1: resultRemoveOneZero1,
            resultDateDue01: resultDateDue01,
            resultNewDateDue01: resultNewDateDue01,
            resultErCnpj: resultErCnpj,
            resultErCnpj2: resultErCnpj2,
            resultErCpf: resultErCpf,
            resultNameUser: resultNameUser
          });
        }
        console.log(control);

        return control;
      }
   // } catch (e) {
   //  
    return false
  //  }
 // }
  
  function formatDate(date) {
    let arrayMonth = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    let day = date.substring(0, 2);
    let month = parseInt(date.substring(3, 5)) - 1;
    month = arrayMonth[month];
    let year = date.substring(6);
    let dateFormat = `${day}${month}${year}`;
    return dateFormat;
  }
  
  function replaceAll(text, value, replacer) {
    while (text.includes(value)) {
      text = text.replace(value, replacer);
    }
    return text;
  }
  
  function replaceOne(text2, value, replacer) {
    text2 = text2.replace(value, replacer);
    return text2;
  }
  