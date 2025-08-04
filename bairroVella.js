
let input = "Jardim das cerejeiras"
input = input.split(' ');

let palavras = ['bairro', 'chacara', 'chacaras','jd','jd.','jd;','parque','pq','pq;','pq.','rec','rec.','recanto','recanto.','vila','estrada','jardim', 'condominio'];

/* for (let word of input){
    for (let palavra of palavras){
        if( word == palavra) input = input.filter(item => item != word)
    }
}

let response = input.toString().replaceAll(',', ' ')
response = `${response[0].toUpperCase()}${response.slice(1)}`
console.log(response);
 */
//O Exemplo acima não roda no builder por causa do for of ---------------
// Versão com loop normal
   

    for (let i = 0; i < input.length; i++) {
        for (let s = 0; s < palavras.length; s++) {
            if (input[i].toUpperCase() == palavras[s].toUpperCase()) {
                input = input.filter(item => item != input[i])

            }
        }
    }

    for (let x=0; x<input.length;x++){
        if (input[0] =='do'| input[0] =='dos'| input[0]=='da'| input[0]=='das'| input[0]=='de'){
            input = input.filter(item => item != input[0])
        }
    }

    let response = input.toString().toLowerCase();
    while (response.includes(',')) {
        response = response.replace(',', ' ');
    }
    response = `${response[0].toUpperCase()}${response.slice(1)}`
    
    console.log( response );


