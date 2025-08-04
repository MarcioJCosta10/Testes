let input = "999999997"
input = input.replace(/\D/g, '');
if(/\d\d(\d)\1{7,8}/.test(input)){
    console.log("invalid");
}

input = input.replace(/\D/g, '');
if(/(\d)\1{7,8}/.test(input)){
    console.log("invalid");
}

