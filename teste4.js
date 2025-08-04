function run(input) {
  let phoneNumber = input.replace(/\D/g, "");

  if (phoneNumber.length == "0" || phoneNumber.length == 0) {
    return false;
  }

  if (/\d\d(\d)\1{7,8}/.test(phoneNumber)) {
    return false;
  }

  if (/(\d)\1{7,8}/.test(phoneNumber)) {
    return false;
  }

  const regex = new RegExp(
    /^(?:\(?([0]?[1-9][0-9])\)?\s?)?(?:((?:9\d|[2-9])\d{3})\-?(\d{4}))$/
  );
  if (regex.test(phoneNumber)) {
    return true;
  }else {
    return false;
  }
}

let input = "+55 11 91680-7115";

const output = run(input);
console.info(output);
