

let message = {"data":{"recipient_type":"individual","type":"interactive","interactive":{"type":"list","body":{"text":"🤖 Datas disponiveis para instalação."},"action":{"button":"Escolha uma data","sections":[{"title":"Durante a semana","rows":[{"id":"ID 1.1","title":"10/Agosto","description":"quarta-feira"},{"id":"ID 1.2","title":"11/Agosto","description":"quinta-feira"},{"id":"ID 1.3","title":"12/Agosto","description":"sexta-feira"},{"id":"ID 1.4","title":"15/Agosto","description":"segunda-feira"}]},{"title":"Finais de semana","rows":[{"id":"ID 2.1","title":"20/Agosto","description":"sábado"},{"id":"ID 2.2","title":"27/Agosto","description":"sábado"},{"id":"ID 2.3","title":"3/Setembro","description":"sábado"},{"id":"ID 2.4","title":"10/Setembro","description":"sábado"}]}]}}},"control":{"week":["10/08/2022 12:00:00","11/08/2022 12:00:00","12/08/2022 12:00:00","15/08/2022 12:00:00"],"weekend":["20/08/2022 12:00:00","27/08/2022 12:00:00","03/09/2022 12:00:00","10/09/2022 12:00:00"]},"dataIXC":[{"datas":"10/Agosto","dataAgenda":"10/08/2022 12:00:00"},{"datas":"11/Agosto","dataAgenda":"11/08/2022 12:00:00"},{"datas":"12/Agosto","dataAgenda":"12/08/2022 12:00:00"},{"datas":"15/Agosto","dataAgenda":"15/08/2022 12:00:00"},{"datas":"20/Agosto","dataAgenda":"20/08/2022 12:00:00"},{"datas":"27/Agosto","dataAgenda":"27/08/2022 12:00:00"},{"datas":"3/Setembro","dataAgenda":"03/09/2022 12:00:00"},{"datas":"10/Setembro","dataAgenda":"10/09/2022 12:00:00"}]}
console.log(message)
let dataInstalacao = "10/Agosto"
  
   const response = message
   const data = []
   const resp = dataInstalacao
  console.log(response)

  //for(let i = 0; i < )
  //  const transformObject = Object.values(response.dataIXC)
  //  const maps = transformObject.map((el) => {
  //     if (el.datas == resp) data.push(el.dataAgenda)
  // })
  //return data[0]
  

 