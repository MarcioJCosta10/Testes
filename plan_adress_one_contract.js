let variavelEntrada = responseGetAdressOneContact

function run(statusGetAdressContact) {

  let response = JSON.parse(statusGetAdressContact)
  let adress = "Não localizado."
  let adressContract = response.registros[0].endereco
  let numberAdress = response.registros[0].numero
      adress = `${adressContract}, Nº ${numberAdress}`   
  return adress
}