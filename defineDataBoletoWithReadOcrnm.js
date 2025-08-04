
  let responseDadosBoleto = {
    quantidadeBoleto: "2",
    boleto01: {
      valor: "R$79,90",
      vencimento: "12/12/2022",
      codigo: "36490.00019 00031.521305 00003.055894 5 00000000007990",
      id: "1452481",
    },
    boleto02: {
      valor: "R$79,90",
      vencimento: "10/01/2023",
      codigo: "36490.00019 00031.521305 00003.307261 6 00000000007990",
      id: "1490369",
    },
  };

  //text read by removing the char of code
  let textRead = "nu\n\nComprovante de\ntransferéncia\n\n8 JAN 2023 -13:44:00\nValor Rga246\n\nTipo de transferéncie Px\n\ndestino\n\nNome: NeMULTFI\n\n \n\n‘cNPY 109s:\n\n \n\n.0/0007-02\n\nhave 969 ae\nPhe néSabor\n\n   \n\n \n\n \n\nInstituigdo\nAgencia 001\nConta 16718\n\nTipo de conta\n\n \n\n1 Dados gerais do pagamento\n\n \n\n \n\n \n\n \n\n \n\n \n\n \n\nIdentifie noosrazrsno00n00000805u89\nador ENAGAS\nVencimento epraeaz2\nExpiracéo yag2028 23:50:85\nsures 097% a0 més\nValor original S720\nMutts 5 159\nValor final Rg a\nHomede Genwani Marcelino Duarte\ndevedor Gextent Marceling Ie\nCPF dodevedor 30.906.\nE} origem\n\nNome\n\nInstituigao NU PAGA \"\nAgencia 001\nConta\n\ncer\n\n \n\nFFL Dados do recebedor\n\nN-MULTIMIDIA\nnome, IELECOMUNICACOES LID\neNPy 10288040/0001-02\n\nLogrede UN REPRESIVHA, 1153, QUINTA\n\n \n\nwre a5 ANGICOS\nCidade coma\nur se\ncep os7T7500\n\n \n\nNu Pagamentos S.A, -Instituicao de\nPagamento\n(CNPI18.236:120/0001-58,\n\nID da transagio:\n\n£182361202023011816435086379'30d\n\nEstamos aqul para ajudar se voce ter\nalguma civida,\n\nMe ajuda —\n\n(Odor, On 7 C4 moran\nuss, das 09h 0 8h horde de So Paul\n\n    \n\f";
  textRead = textRead.toLowerCase();
  textRead = replaceAll(textRead, ".", "");
  textRead = replaceAll(textRead, " ", "");
  textRead = replaceAll(textRead, "linhadigitavel", "");
  textRead = replaceAll(textRead, "\n", "");
  textRead = replaceAll(textRead, "‘", "");
  textRead = replaceAll(textRead, ",", "");
  textRead = replaceAll(textRead, "o", "");
  console.log(textRead);
  var properties = Object.keys(responseDadosBoleto);
  var newObject = { boletos: [] };
  var dadosBoleto;

  if (responseDadosBoleto.quantidadeBoleto == 1) {
    newObject.boletos.valor = responseDadosBoleto.valor;
    newObject.boletos.vencimento = responseDadosBoleto.vencimento;
    newObject.boletos.codigo = responseDadosBoleto.codigo;
    newObject.boletos.id = responseDadosBoleto.id;
    dadosBoleto = newObject;

    let code = dadosBoleto.boletos.codigo;
    code = replaceAll(code, " ", "");
    code = replaceAll(code, ".", "");

    let removeOneZero1 = replaceOne(code, "0", "");
    let er1 = new RegExp(code);
    let result1 = er1.test(textRead);

    let erRemoveOneZero1 = new RegExp(removeOneZero1);
    let resultRemoveOneZero1 = erRemoveOneZero1.test(textRead);

    let dateDue01 = dadosBoleto.boletos.vencimento;
    let erDateDue01 = new RegExp(dateDue01);
    let resultDateDue01 = erDateDue01.test(textRead);
    let newDateDue01 = formatDate(dateDue01);
    let erNewDateDue01 = new RegExp(newDateDue01);
    let resultNewDateDue01 = erNewDateDue01.test(textRead);

    control = {
      //textRead:textRead,
      //er1: er1,
      result1: result1,
      //erRemoveOneZero1: erRemoveOneZero1,
      resultRemoveOneZero1: resultRemoveOneZero1,
      //erDateDue01: erDateDue01,
      resultDateDue01: resultDateDue01,
      //erNewDateDue01: erNewDateDue01,
      resultNewDateDue01: resultNewDateDue01,
    };
    console.log(control)
    return control;
  }
  if (responseDadosBoleto.quantidadeBoleto > 1) {
    var properties = Object.keys(responseDadosBoleto);
    var newObject = { boletos: [] };
    for (let k = 1; k < properties.length; k++) {
      newObject.boletos.push(responseDadosBoleto[properties[k]]);
    }
    dadosBoleto = newObject;
    var control = [];
    for (let l = 0; l < dadosBoleto.boletos.length; l++) {
      let code = dadosBoleto.boletos[l].codigo;
      code = replaceAll(code, " ", "");
      code = replaceAll(code, ".", "");
      let removeOneZero1 = replaceOne(code, "0", "");

      let er1 = new RegExp(code);
      let result1 = er1.test(textRead);
      let erRemoveOneZero1 = new RegExp(removeOneZero1);
      let resultRemoveOneZero1 = erRemoveOneZero1.test(textRead);

      let dateDue01 = dadosBoleto.boletos[l].vencimento;
      let erDateDue01 = new RegExp(dateDue01);
      let resultDateDue01 = erDateDue01.test(textRead);
      let newDateDue01 = formatDate(dateDue01);
      let erNewDateDue01 = new RegExp(newDateDue01);
      let resultNewDateDue01 = erNewDateDue01.test(textRead);

      control.push({
        //textRead: textRead,
        //er1: er1,
        result1: result1,
        //erRemoveOneZero1: erRemoveOneZero1,
        resultRemoveOneZero1: resultRemoveOneZero1,
        //erDateDue01: erDateDue01,
        resultDateDue01: resultDateDue01,
        //erNewDateDue01: erNewDateDue01,
        resultNewDateDue01: resultNewDateDue01,
      });
    }
    console.log(control);
    return control;
  }

function formatDate(date) {
  let arrayMonth = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  let day = date.substring(0, 2);
  let month = parseInt(date.substring(3, 5)) - 1;
  month = arrayMonth[month];
  let year = date.substring(6);
  let dateFormat = `${day}${month}${year}`;
  return dateFormat;
}
function replaceAll(text, value, replacer) {
  while (text.includes(value)) {
    text = text.replace(value, replacer);
  }
  return text;
}
function replaceOne(text2, value, replacer) {
  text2 = text2.replace(value, replacer);
  return text2;
}
