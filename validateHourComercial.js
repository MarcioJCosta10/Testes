      //hora cliente "2022-10-26T20:48:00.406Z"
      try{
      var dataAtual = new Date("2022-10-26T20:48:00.406Z")
      console.log("dataAtual              ", dataAtual)
      var diaSemana = dataAtual.getDay()
      
    
      if (diaSemana == 0) {
          return false
      }

      //define comparison hour week
      var hourComparisonWeekStart = new Date();
      hourComparisonWeekStart.getHours(hourComparisonWeekStart.setHours(08, 00, 00))
      var hourComparisonWeekEnd = new Date();
      hourComparisonWeekEnd.getHours(hourComparisonWeekEnd.setHours(19, 00, 00))
      console.log("hourComparisonWeekStart",hourComparisonWeekStart)
      console.log("hourComparisonWeekEnd  ",hourComparisonWeekEnd)
      
      //define comparison hour Saturday 
      var hourComparisonSaturdayStart = new Date();
      hourComparisonSaturdayStart.getHours(hourComparisonSaturdayStart.setHours(08, 00, 00))
      var hourComparisonSaturdayEnd = new Date();
      hourComparisonSaturdayEnd.getHours(hourComparisonSaturdayEnd.setHours(17, 00, 00))


      var horaValida = true;

      //Segunda
      if (diaSemana == 1) {
          if ((dataAtual < hourComparisonWeekStart) || (dataAtual > hourComparisonWeekEnd)) {
              horaValida = false
              console.log(horaValida)
              return horaValida
          }
      }
      //terça
      if (diaSemana == 2) {
          if ((dataAtual < hourComparisonWeekStart) || (dataAtual > hourComparisonWeekEnd)) {
              horaValida = false
              console.log(horaValida)
              return horaValida
          }
      }
      //Quarta
      if (diaSemana == 3) {
        console.log((( hourComparisonWeekEnd)))        
          if ((dataAtual < hourComparisonWeekStart) || (dataAtual > hourComparisonWeekEnd)) {  
            horaValida = false
              console.log(horaValida)
              return horaValida
          }
      }

      //Quinta
      if (diaSemana == 4) {
          if ((dataAtual < hourComparisonWeekStart) || (dataAtual > hourComparisonWeekEnd)) {
              horaValida = false
              console.log(horaValida)
              return horaValida
          }
      }
      //Sexta
      if (diaSemana == 5) {
          if ((dataAtual < hourComparisonWeekStart) || (dataAtual > hourComparisonWeekEnd)) {
              horaValida = false
              console.log(horaValida)
              return horaValida
          }
      }
      //Sabado
      if (diaSemana == 6) {
          if ((dataAtual < hourComparisonWeekStart) || (dataAtual > hourComparisonWeekEnd)) {
              horaValida = false
              console.log(horaValida)
              return horaValida
          }
      }
      //console.log(horaValida)
      return horaValida
      }catch(e){console.log(false)}
      
