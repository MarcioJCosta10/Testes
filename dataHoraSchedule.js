
      let setor = "liberarservico"
      //define date current
      let dateAtual = new Date();


      if (setor == 'financeiro') {
          var hourMinWeek = createNewHour({ baseDate: dateAtual, hours: 08, minutes: 00, seconds: 00 })
          var hourMaxWeek = createNewHour({ baseDate: dateAtual, hours: 18, minutes: 00, seconds: 00 })
          var hourMinSat = createNewHour({ baseDate: dateAtual, hours: 08, minutes: 00, seconds: 00 })
          var hourMaxSat = createNewHour({ baseDate: dateAtual, hours: 17, minutes: 00, seconds: 00 })
          var hourMinSun = createNewHour({ baseDate: dateAtual, hours: 8, minutes: 00, seconds: 00 })
          var hourMaxSun = createNewHour({ baseDate: dateAtual, hours: 16, minutes: 50, seconds: 00 })
      } else if (setor == 'comercial') {
          var hourMinWeek = createNewHour({ baseDate: dateAtual, hours: 08, minutes: 00, seconds: 00 })
          var hourMaxWeek = createNewHour({ baseDate: dateAtual, hours: 19, minutes: 00, seconds: 00 })
          var hourMinSat = createNewHour({ baseDate: dateAtual, hours: 08, minutes: 00, seconds: 00 })
          var hourMaxSat = createNewHour({ baseDate: dateAtual, hours: 17, minutes: 00, seconds: 00 })
          var hourMinSun = createNewHour({ baseDate: dateAtual, hours: 8, minutes: 00, seconds: 00 })
          var hourMaxSun = createNewHour({ baseDate: dateAtual, hours: 16, minutes: 00, seconds: 00 })
      } 
       else if (setor == 'liberarservico') {
          var hourMinWeek = createNewHour({ baseDate: dateAtual, hours: 08, minutes: 00, seconds: 00 })
          var hourMaxWeek = createNewHour({ baseDate: dateAtual, hours: 21, minutes: 00, seconds: 00 })
          var hourMinSat = createNewHour({ baseDate: dateAtual, hours: 08, minutes: 00, seconds: 00 })
          var hourMaxSat = createNewHour({ baseDate: dateAtual, hours: 17, minutes: 00, seconds: 00 })
          var hourMinSun = createNewHour({ baseDate: dateAtual, hours: 8, minutes: 00, seconds: 00 })
          var hourMaxSun = createNewHour({ baseDate: dateAtual, hours: 16, minutes: 00, seconds: 00 })
      }else {
          var hourMinWeek = createNewHour({ baseDate: dateAtual, hours: 08, minutes: 00, seconds: 00 })
          var hourMaxWeek = createNewHour({ baseDate: dateAtual, hours: 21, minutes: 00, seconds: 00 })
          var hourMinSat = createNewHour({ baseDate: dateAtual, hours: 08, minutes: 00, seconds: 00 })
          var hourMaxSat = createNewHour({ baseDate: dateAtual, hours: 17, minutes: 00, seconds: 00 })
          var hourMinSun = createNewHour({ baseDate: dateAtual, hours: 8, minutes: 00, seconds: 00 })
          var hourMaxSun = createNewHour({ baseDate: dateAtual, hours: 16, minutes: 00, seconds: 00 })
      }
      //get day
      let day = dateAtual.getDay();
      console.log(day)

      //define currentt hour
      let hourNow = new Date();

      //define date agend       
      let dateAgendamento = new Date();

      // comparison   
  if(day > 0 && day <= 6){
      if ((hourNow < hourMinWeek) && (day > 0 && day < 6)) {
          
          dateAgendamento.setDate(dateAgendamento.getDate())
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow > hourMaxWeek) && (day > 0 && day < 6)) {
          
        dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow < hourMinSat) && (day === 6)) {
        
          dateAgendamento.setDate(dateAgendamento.getDate())
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow > hourMaxSat && day == 6) && (setor == 'comercial' || setor == 'financeiro' || setor == 'liberarservico')) {
        console.log('Teste')  
        dateAgendamento.setDate(dateAgendamento.getDate() + 2)
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow > hourMaxSat) && (day === 6) && (setor != 'comercial') && (setor != 'financeiro') || (setor != 'liberarservico')) {
          dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00)
      }        
      
  }
  if(day === 0){
      if ((hourNow < hourMinWeek) && (day > 0 && day < 6)) {
          dateAgendamento.setDate(dateAgendamento.getDate())
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow > hourMaxWeek) && (day > 0 && day < 6)) {
          dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow < hourMinSat) && (day === 6)) {
          dateAgendamento.setDate(dateAgendamento.getDate())
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow > hourMaxSat) && (day === 6) && (setor == 'comercial') || (setor == 'financeiro') || (setor == 'liberarservico')) {
          dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow > hourMaxSat) && (day === 6) && (setor != 'comercial') && (setor != 'financeiro') && (setor != 'liberarservico')) {
          dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00)
      }
          else if ((day === 0) && (setor == 'comercial')) {
          dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((day === 0) && (setor == 'financeiro')) {
          dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00)
      } 
      else if ((day === 0) && (setor == 'liberarservico')) {
          dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00)
      }            
             
      else if ((hourNow < hourMinSun) && (day === 0) && (setor != 'comercial') && (setor != 'financeiro') && (setor != 'liberarservico')) {
          dateAgendamento.setDate(dateAgendamento.getDate())
          dateAgendamento.setHours(08, 00, 00)
      }
      else if ((hourNow > hourMaxSun) && (day === 0) && (setor != 'comercial') && (setor != 'financeiro') && (setor != 'liberarservico')) {
          dateAgendamento.setDate(dateAgendamento.getDate() + 1)
          dateAgendamento.setHours(08, 00, 00, 00)
      }
  }
      //return dateAgendamento;
      console.log(dateAgendamento);


//create new date by @MV
function createNewHour({ baseDate, hours, minutes, seconds }) {
  let date = new Date(baseDate.setHours(hours));
  date = new Date(date.setMinutes(minutes));
  date = new Date(date.setSeconds(seconds));
  return date;
}
