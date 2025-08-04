

let input = "29/01/1999"
console.log(input.length)
let re = new RegExp(/\d{2}\/\d{2}\/\d{4}/)
let dateValid = re.test(input)
if (dateValid == false){
  //console.log('Data invalida')
}
input = input.trim()
let diaNasc = input.substring(0,2)
let mesNasc = input.substring(3,5)
let anoNasc = input.substring(6,)
let dataNascFormat = `${anoNasc}-${mesNasc}-${diaNasc}`
let dateNascIxc = `${diaNasc}/${mesNasc}/${anoNasc}`
let compareDateNasc = new Date(dataNascFormat)
let dateNow = new Date()
let diffDate = Math.abs(dateNow - compareDateNasc)
    diffYear = parseInt(diffDate / (1000*60*60*24) / 365)
if (diffYear < 18){
  //console.log('Data inválida')
}

//console.log(dateNascIxc)

let date = new Date()
    dia = date.getDate()
    if (dia <=9){
      dia =`0${dia}`
    }

console.log(dia)

