function run() {
    const data = new Date()
    const dia = data.getDate()
    const mes = data.getMonth()
    const ano = data.getFullYear()
    const dSemana = data.getDay()

    const dataInicial = new Date(ano, mes, dia + 2).toJSON()
    const dataInicialFds = new Date(ano, mes, dia + 2).toJSON()
    const dataFinal = new Date(ano, mes, dia + 40, 20, 59, 59).toJSON()

    const objReg = new RegExp(/([0-9]{4}-[0-9]{2}-[0-9]{2})/, 'gm')

    const min = dataInicial.match(objReg)
    const minFds = dataInicialFds.match(objReg)
    const max = dataFinal.match(objReg)  

    console.log( {
        dataInicial: min[0],
        dataFinal: max[0],
        dataInicialFds: minFds[0]
    })
    return {
        dataInicial: min[0],
        dataFinal: max[0],
        dataInicialFds: minFds[0]
    }
}
run()

function run2() {
    const data = new Date();
    const dia = data.getDate();
    const mes = data.getMonth();
    const ano = data.getFullYear();
  
    const valid = new RegExp(/[0-9]{4}-[0-9]{2}-[0-9]{2}/gm);
  
    const dataMin = new Date(ano, mes, dia + 3).toJSON();
    const dataMax = new Date(ano, mes, dia + 30, 20, 59, 59).toJSON();
  
    const dataInicial = dataMin.match(valid)[0];
    const dataFinal = dataMax.match(valid)[0];
    
    console.log( {
        dataInicial,
        dataFinal,
      })
    return {
      dataInicial,
      dataFinal,
    };
  }
  
  run2()