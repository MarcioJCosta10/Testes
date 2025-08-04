
function run(input) {
    
    let input = input;
    let newInput = [];
    if (!input)
        return false;

    
    input = input.toLowerCase(input);
    input = input.replace(/estrada |chacara |jardim |chacaras |condominio |bairro |jd |jd. |jd; |parque |pq |pq; |pq. |rec |rec. |recanto |vila /gm, '');
    input = input.split(' ');
    input.forEach((item)=>{newInput.push(item.charAt(0).toUpperCase()+item.slice(1))});
    input = newInput.toLocaleString().replace(',',' ');
    input = input.toLocaleString().replace(',',' ');


    return input;
}

