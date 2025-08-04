
let input = "   Marcio        da de das dos do    Teste Jose da Costa  Silva"
    input = input.toLocaleLowerCase()
    input= input.split(" ")
    let nome = ""
    
    for (let i=0; i < input.length; i++){
      if(input[i]!= ""){
        let result = input[i]
            if(result != "da"&&result != "de" &&result != "das"&&result != "do"&&result != "dos"){
              result = result[0].toUpperCase()+result.substring(1)
            }            
            nome +=result+" "
      }
    }
    console.log(nome)
    

