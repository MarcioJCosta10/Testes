let responseLastMessage = {
    "template": {
        "recipient_type": "individual",
        "type": "interactive",
        "interactive": {
            "type": "list",
            "header": {
                "text": "Menu Voltar",
                "type": "text"
            },
            "body": {
                "text": "Para qual etapa gostaria de retornar?"
            },
            "action": {
                "button": "Opções",
                "sections": [
                    {
                        "title": "Recomendado",
                        "rows": [
                            {
                                "id": "ID 1.1",
                                "title": "Início",
                                "description": "Voltar ao menu inicial"
                            },
                            {
                                "id": "ID 1.2",
                                "title": "Menu Assinante",
                                "description": "Ir ao menu do assinante"
                            }
                        ]
                    },
                    {
                        "title": "Recentes",
                        "rows": [
                            {
                                "id": "ID 2.1",
                                "title": "Voltar à etapa anterior",
                                "description": "Planos de Internet / PF"
                            },
                            {
                                "id": "ID 2.2",
                                "title": "Voltar 02 etapas",
                                "description": "PF/PJ"
                            },
                            {
                                "id": "ID 2.3",
                                "title": "Voltar 03 etapas",
                                "description": "Boas vindas"
                            },
                            {
                                "id": "ID 2.4",
                                "title": "Voltar 04 etapas",
                                "description": "Planos Residência"
                            }
                        ]
                    }
                ]
            }
        }
    },
    "control": {
        "Inicio": "welcome",
        "Menu Assinante": "e06998d1-f13e-4916-b151-4b3ddb86a9d7",
        "Voltar à etapa anterior": "492575c1-f9a0-491a-a6e3-2c34135db9c4",
        "Voltar 02 etapas": "aa939c5c-968d-46d5-b215-28f665154a44",
        "Voltar 03 etapas": "welcome",
        "Voltar 04 etapas": "471ae674-5b13-48de-bc75-05ce3460248d"
    }
}

let input = 'Voltar 04 etapas';
let control = responseLastMessage.control    
    const idMessage = control[input]
/*
let arraySectionsRecentes = responseLastMessage.template.interactive.action.sections[0].rows
let arraySectionsRecomendados = responseLastMessage.template.interactive.action.sections[1].rows

for (let s = 0; s < arraySectionsRecentes.length; s++){
        if (arraySectionsRecentes[s].id == input){
            idOption = arraySectionsRecentes[s].title
        }
}

for (let x = 0; x < arraySectionsRecomendados .length; x++){
        if (arraySectionsRecomendados [x].id == input){
            idOption = arraySectionsRecomendados [x].title
        }
}
let control = responseLastMessage.control

function getId(string){
    if (string == 'Inicio'){
        return control.Inicio
    }else if(string == 'MenuAssinante'){
    	return control['#Menu Assinante']		
    }else if (string == 'Voltar 02 etapas'){
    	return control['Voltar 02 etapas']
    }else if(string == 'Voltar 03 etapas'){
    	return control['Voltar 03 etapas']
    }else if(string == 'Voltar 04 etapas'){
    	return control['Voltar 04 etapas']	
    }else if (string == 'Voltar 05 etapas'){
    	return control['Voltar 05 etapas']
    }
}

console.log(getId(idOption))
*/
console.log(idMessage)