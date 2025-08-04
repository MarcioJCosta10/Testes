

  let date = new Date()
  let dia = date.getDate()
  if (dia <= 9) {
      dia = `0${dia}`
  }
  let mes = date.getMonth() + 1
  if (mes != '10' | mes != '11' | mes != '12') {
      mes = `0${mes}`
  }
  let arrayMes = [{
      "01": "Janeiro",
      "02": "Fevereiro",
      "03": "Março",
      "04": "Abril",
      "05": "Maio",
      "06": "Junho",
      "07": "Julho",
      "08": "Agosto",
      "09": "Setembro",
      "10": "Outubro",
      "11": "Novembro",
      "12": "Dezembro"

  }]
 

  let ano = date.getFullYear()
  let dateNow = `Cotia, ${dia} de ${arrayMes[0][mes]} de ${ano}.`

  console.log(dateNow)
