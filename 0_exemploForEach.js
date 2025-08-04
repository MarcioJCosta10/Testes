// ForEach é uma função do objeto do tipo array e vai executar uma função
// para cada elemento desse array

let listaDeAprovados = ['teste1@teste1.com','teste2@teste2.com','teste3@teste3.com'];

const enviarEmail = (email, posicao)=>{
    //console.log(`Email ${posicao} enviado prar ${email} foi enviado com sucesso.`)
};

// ForEach espera que passe uma função que tenha obrigatoriamente 1 parametro: que é o proprio item;
// e tem dois parametros opcionais: 
// 2º a posição do item no proprio array
// 3º a propria lista que estamos percorrendo
listaDeAprovados.forEach((item, posicao, array) =>{
    enviarEmail(item, posicao); 
    //console.log(`Total de pessoas inscritas ${array.length}`)   
})

