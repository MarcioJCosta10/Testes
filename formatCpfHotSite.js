let preCPF = "06455461606"

  if (preCPF.length == 14) {
      let cnpj = preCPF;

      let cnpj01 = cnpj.slice(0, 2);
      let cnpj02 = cnpj.slice(2, 5);
      let cnpj03 = cnpj.slice(5, 8);
      let cnpj04 = cnpj.slice(8, 12);
      let cnpj05 = cnpj.slice(12, 14);

      let cnpjFormatado = cnpj01 + "." + cnpj02 + "." + cnpj03 + "/" + cnpj04 + "-" + cnpj05;
      let cnpjFormatadoHotSite = cnpj01 + cnpj02 + cnpj03 + cnpj04 + cnpj05

      return { cnpjFormatado, cnpjFormatadoHotSite };
  } else if (preCPF.length == 11) {
      let cpf = preCPF;

      let cpf01 = cpf.slice(0, 3);
      let cpf02 = cpf.slice(3, 6);
      let cpf03 = cpf.slice(6, 9);
      let cpf04 = cpf.slice(9, 11);

      let cpfFormatado = cpf01 + "." + cpf02 + "." + cpf03 + "-" + cpf04;
      let cpfFormatadoHotSite = cpf01 + cpf02 + cpf03 + cpf04;
      console.log({cpfFormatado, cpfFormatadoHotSite})
      //return { cpfFormatado, cpfFormatadoHotSite }
  }
  return "ERRO CPF/CNPJ"
