//function run(input){
  //  if (!input)
    //return false;
    let input = "sim";
    const sim = ['sim','1','[1]'];

   // if(validInput(sim,input))
      //return "Sim";
    const nao = ['Não','2','[2]'];
   // if(validInput(nao,input))
       // return "Não";

//}
console.log(validInput(sim,input))

function validInput(list,input){
    input = input.toLowerCase().trim();
    let result = false;
    for (let i= 0; i < list.length; i++){
        const regex = list[i];
        if(input.match(new RegExp(regex, "g"))){
            let result = true;
            break;
        }
       
    }
    return result;
}
