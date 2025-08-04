

  let response = {
    "isOpen": true,
    "10:00:00": 1,
    "11:00:00": 1,
    "12:00:00": 1,
    "13:00:00": 1,
    "14:00:00": 1,
    "15:00:00": 1
}
  let message = {
      recipient_type: "individual",
      type: "interactive",
      interactive: {
          type: "list",
          body: {
              text: "*Para qual horário você quer agendar?*",
          },
          action: {
              button: "Escolha aqui: ⏰",
              sections: [
                  {
                      title: "Escolha aqui seu horário",
                      rows: []
                  }
              ]
          }
      }
  }
  var arrayHours = Object.keys(response) 
  for (let i = 1; i < arrayHours.length; i++) {
      let totalVagas = response[arrayHours[i]]
      console.log(totalVagas)
      if(totalVagas>=1){
        message.interactive.action.sections[0].rows.push({
          id: `ID:1.${i}`,
          title: `${arrayHours[i].substring(0, 5)}`,
          description: `Restam ${totalVagas} vagas ❣️`
      })  
      }
      
  }
  console.log( message.interactive.action.sections[0].rows)
  return message
