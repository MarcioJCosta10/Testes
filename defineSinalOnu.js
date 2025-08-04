//function run(responseSinalOnu){
    let objetoDadosSinalOnu = {
        "page": "1",
        "total": "1",
        "registros": [
            {
                "id_projeto": "0",
                "id_contrato": "217",
                "gemport": "",
                "ip_gerencia": "20",
                "login_onu_cliente": "30",
                "senha_onu_cliente": "30",
                "porta_telnet_onu_cliente": "10",
                "perfil_onu_cliente": "0",
                "script_onu_cliente": "",
                "senorid": "",
                "latitude": "",
                "longitude": "",
                "endereco_padrao_cliente": "S",
                "id_condominio": "0",
                "bloco": "",
                "apartamento": "0",
                "cep": "",
                "endereco": "",
                "numero": "",
                "bairro": "",
                "cidade": "0",
                "referencia": "",
                "complemento": "",
                "distancia_onu": "",
                "vlan_dhcp": "",
                "vlan_tr69": "",
                "vlan_iptv": "",
                "vlan_voip": "",
                "vlan_pppoe": "100",
                "vlan_outros": "",
                "id_ramal": "0",
                "id_onu_unms": "",
                "id_activity": "",
                "radpop_estrutura": "N",
                "porta_web_onu_cliente": "0",
                "id": "24323",
                "id_transmissor": "1",
                "nome": " 249 ",
                "id_caixa_ftth": "0",
                "porta_ftth": "0",
                "id_login": "6318",
                "onu_numero": "2",
                "service_port": "",
                "onu_tipo": "HWTC",
                "ponid": "0/5/7",
                "mac": "485754437A4A25A1",
                "comandos": "interface gpon #subrack#/#slot#; ont add #pon#  sn-auth #onu_mac# omci ont-lineprofile-id 1 ont-srvprofile-id 1 desc #nome#; ont port native-vlan #pon# #onu_numero# eth 1 vlan #vlan_pppoe# priority 0; quit; service-port vlan  #vlan# gpon #pon_id# ont #onu_numero# gemport 1 multi-service user-vlan #vlan_pppoe# tag-transform translate;",
                "sinal_rx": "-18.32",
                "sinal_tx": "-22.30",
                "temperatura": "45.00",
                "voltagem": "3.38",
                "data_sinal": "2023-06-08 02:25:04",
                "id_perfil": "17",
                "slotno": "5",
                "ponno": "7",
                "tipo_autenticacao": "MAC",
                "versao": "",
                "vlan": "1005",
                "causa_ultima_queda": "LOSi/LOBi",
                "id_hardware": "0"
            }
        ]
    }//JSON.parse(responseSinalOnu)
    let SinalTx 
    let SinalRx
    let retornoAlarme 
    let howManyDate = parseInt(objetoDadosSinalOnu.total )
   
    
    if(howManyDate  == 0 || howManyDate >= 2){
            SinalTx = 0
            SinalRx = 0
            retornoAlarme = "Não foi possivel ver o sinal"
    }else{
        SinalTx = parseInt(objetoDadosSinalOnu.registros[0].sinal_tx)
        SinalRx = parseInt(objetoDadosSinalOnu.registros[0].sinal_rx)  
        console.log();  
        console.log(SinalRx == 0 || SinalTx == 0);   
            if ( SinalRx == 0 || SinalTx == 0){
                retornoAlarme = "ONU_Alarmada"
            } else if ( SinalTx < -24 || SinalRx < -26) {
                retornoAlarme = "Sinal_fora_dos_Padrões" 
            } else {
                retornoAlarme = "Sinal_dentro_dos_Padrões"    
            }
    }
    return {
        "SinalIda":SinalTx, 
        "SinalVolta":SinalRx, 
        "retorno":retornoAlarme,
        "objetoDadosSinalOnu":howManyDate
        }
      
   // }