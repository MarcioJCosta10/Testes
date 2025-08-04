let variavelEntrada = responseGetAdressContact, responseGetAdressOneContact

function run(responseGetAdressContact, responseGetAdressOneContact) {

  let response = JSON.parse(responseGetAdressContact)
  let responseOne = JSON.parse(responseGetAdressOneContact)

  let adress = "Não localizado."
  let adressContract = response.registros[0].endereco
  let numberAdress = response.registros[0].numero
      adress = `${adressContract}, Nº ${numberAdress}`

  if (adress == ', Nº ') {
      adressContract = responseOne.registros[0].endereco
      numberAdress = responseOne.registros[0].numero
      adress = `${adressContract}, Nº ${numberAdress}`
  }
  return adress
}
