// 


  let data = new Date();
  let hora = data.getHours();
  let day = data.getDay()

  if (day != 4) {
      if (hora <= 9 || hora >= 18) {
          console.log("HorarioNaoPermitido")
      } else {
          console.log("HorarioPermitido")
      }
  } else if (day == 4) {
      console.log("HorarioNaoPermitido")
  }

