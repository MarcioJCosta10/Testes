function run(response, previous) {
    let lastMessage = JSON.parse(response);
    let arraySent = [];

    let arrayItens = lastMessage.resource.items;

    if (previous === '6bf7f376-4480-4a57-9a4e-1315baf3c463') {
        

        arrayItens.forEach((item) => {
            if (item.direction === 'sent' && item.metadata['#stateId'] != '2c791c9c-ed47-4725-b348-d4c941a8b1c1') {
                arraySent.push(item)
            }
        })

        let arraySent = arraySent.filter(item => item.metadata['#stateId'] != '6bf7f376-4480-4a57-9a4e-1315baf3c463')

        if (arraySent[arraySent.length - 1].type === 'application/json') {
            let message = arraySent[arraySent.length - 1].content
        }

        let stateId = arraySent[arraySent.length - 1].metadata['#stateId']

        let messageType = arraySent[arraySent.length - 1].type

        return {
            'message': message,
            'stateId': stateId,
            "type": messageType
        }
    }else{
    
        arrayItens.forEach((item) => {
            if (item.direction === 'sent' && item.metadata['#stateId'] != '2c791c9c-ed47-4725-b348-d4c941a8b1c1') {
                arraySent.push(item)
            }
        })

        if (arraySent[0].type === 'application/json') {
            let message = arraySent[0].content
        }

        let stateId = arraySent[0].metadata['#stateId']

        let messageType = arraySent[0].type

        return {
            'message': message,
            'stateId': stateId,
            "type": messageType
            }
        }
    }




