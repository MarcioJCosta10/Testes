
    try {
      const responsetest = {
        "March": {
            "18": {
                "Total Instalações": 17,
                "Total outros serviços": 0,
                "Instalações Cotia": 17,
                "Instalações Vargem Grande": 0,
                "Instalações Embu": 0,
                "Instalações Prédios Cotia": 0,
                "Instalações Prédios Vargem Grande": 0,
                "Instalações Empresas": 0,
                "Dia Semana": "Saturday",
                "Data Escolhida": "18/03/2023 12:00:00"
            },
            "25": {
                "Total Instalações": 14,
                "Total outros serviços": 0,
                "Instalações Cotia": 14,
                "Instalações Vargem Grande": 0,
                "Instalações Embu": 0,
                "Instalações Prédios Cotia": 0,
                "Instalações Prédios Vargem Grande": 0,
                "Instalações Empresas": 0,
                "Dia Semana": "Saturday",
                "Data Escolhida": "25/03/2023 12:00:00"
            }
        },
        "April": {
            "1": {
                "Total Instalações": 3,
                "Total outros serviços": 0,
                "Instalações Cotia": 3,
                "Instalações Vargem Grande": 0,
                "Instalações Embu": 0,
                "Instalações Prédios Cotia": 0,
                "Instalações Prédios Vargem Grande": 0,
                "Instalações Empresas": 0,
                "Dia Semana": "Saturday",
                "Data Escolhida": "01/04/2023 12:00:00"
            },
            "8": {
                "Total Instalações": 0,
                "Total outros serviços": 0,
                "Instalações Cotia": 0,
                "Instalações Vargem Grande": 0,
                "Instalações Embu": 0,
                "Instalações Prédios Cotia": 0,
                "Instalações Prédios Vargem Grande": 0,
                "Instalações Empresas": 0,
                "Dia Semana": "Saturday",
                "Data Escolhida": "08/04/2023 12:00:00"
            },
            "15": {
                "Total Instalações": 0,
                "Total outros serviços": 0,
                "Instalações Cotia": 0,
                "Instalações Vargem Grande": 0,
                "Instalações Embu": 0,
                "Instalações Prédios Cotia": 0,
                "Instalações Prédios Vargem Grande": 0,
                "Instalações Empresas": 0,
                "Dia Semana": "Saturday",
                "Data Escolhida": "15/04/2023 12:00:00"
            },
            "22": {
                "Total Instalações": 0,
                "Total outros serviços": 0,
                "Instalações Cotia": 0,
                "Instalações Vargem Grande": 0,
                "Instalações Embu": 0,
                "Instalações Prédios Cotia": 0,
                "Instalações Prédios Vargem Grande": 0,
                "Instalações Empresas": 0,
                "Dia Semana": "Saturday",
                "Data Escolhida": "22/04/2023 12:00:00"
            }
        }
    }
      const datas = [];
  
      let months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
      ]
  
      for (let i = 0; i <= months.length; i++) {
        if (responsetest[months[i]] != undefined) {
          let dates = responsetest[months[i]];
  
          // Loop por cada prop para verificar se há vaga ou não
          const days = Object.keys(dates);
  
          for (let j = 0; j < days.length; j++) {
            if (dates[days[j]]["Total Instalações"] < 12) {
              datas.push({
                data: `(${formataDia(dates[days[j]]["Dia Semana"])}) - ${
                  days[j]
                  }/${formataMes(months[i])}`,
                dataAgenda: dates[days[j]]["Data Escolhida"],
              });
            }
          }
          continue;
        } else {
          continue;
        }
      }
      console.log(datas)
      return {
        data1: datas[0],
        data2: datas[1],
        data3: datas[2],
        data4: datas[3],
      };
  
    } catch (e) { return false }
  
  
  
  
  function formataMes(months) {
    if (months == "January") return months = "Janeiro"
    if (months == "February") return months = "Fevereiro"
    if (months == "March") return months = "Março"
    if (months == "April") return months = "Abril"
    if (months == "May") return months = "Maio"
    if (months == "June") return months = "Junho"
    if (months == "July") return months = "Julho"
    if (months == "August") return months = "Agosto"
    if (months == "September") return months = "Setembro"
    if (months == "October") return months = "Outubro"
    if (months == "November") return months = "Novembro"
    if (months == "December") return months = "Dezembro"
  }
  
  function formataDia(date_semana) {
    if (date_semana == "Saturday") return date_semana = "Sábado"
  }