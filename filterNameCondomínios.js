let response = {
    "message": "success",
    "id": {
        "total": "5",
        "data": [
            {
                "id": "306",
                "condominio": "Condomínio Parque Real",
                "cnpj": "",
                "id_cidade": "3410",
                "endereco": "Estrada Morro Grande",
                "numero": "2033",
                "cep": "06719-500",
                "sindico": "",
                "celular_sindico": "",
                "data_cadastro": "0000-00-00",
                "obs": "Instalações gratuitas mediante à fidelização de contrato.",
                "bairro": "Jardim Ísis"
            },
            {
                "id": "276",
                "condominio": "Thermas da Mata",
                "cnpj": "",
                "id_cidade": "3410",
                "endereco": "Estrada Morro Grande",
                "numero": "3000",
                "cep": "06719-500",
                "sindico": "",
                "celular_sindico": "",
                "data_cadastro": "0000-00-00",
                "obs": "Tipo de conexão: FIBRA - Valor da instalação sob analise.",
                "bairro": "Jardim Ísis"
            },
            {
                "id": "212",
                "condominio": "Condomínio Tangará",
                "cnpj": "",
                "id_cidade": "3410",
                "endereco": "Estrada Morro Grande",
                "numero": "3725",
                "cep": "06719-500",
                "sindico": "",
                "celular_sindico": "",
                "data_cadastro": "0000-00-00",
                "obs": "Valor de instalação: R$50,00 - Instalação FIBRA - Condomínio de apartamentos -\nPermite a entrada até as 16:00 horas durante a semana.",
                "bairro": "Jardim Ísis"
            },
            {
                "id": "150",
                "condominio": "Condomínio Le Mont I",
                "cnpj": "",
                "id_cidade": "3410",
                "endereco": "Estrada Morro Grande",
                "numero": "3510",
                "cep": "06719-500",
                "sindico": "",
                "celular_sindico": "",
                "data_cadastro": "0000-00-00",
                "obs": "Valor da instalação: R$50,00 - Tipo de conexão: FIBRA - Condomínios de apartamentos. ",
                "bairro": "Jardim Ísis"
            },
            {
                "id": "53",
                "condominio": "Condomínio Le Mont II",
                "cnpj": "",
                "id_cidade": "3410",
                "endereco": "Estrada Morro Grande",
                "numero": "3502",
                "cep": " 06719-500",
                "sindico": "",
                "celular_sindico": "",
                "data_cadastro": "0000-00-00",
                "obs": "Valor da instalação: R$50,00 - Tipo de conexão: FIBRA - Condomínio de apartamentos - Atendimento aos sábados: 09:00 as 13:00 Localização: 0/16/0.",
                "bairro": "Jardim Ísis"
            }
        ]
    }
}
let idChoosed = "306"
let arrayData = response.id.data 
let arrayFiltred = arrayData.filter(item => item.id ===  idChoosed)
console.log(arrayFiltred[0].id);


