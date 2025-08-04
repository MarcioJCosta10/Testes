function run(responseConsultaWeek) {
    try {
  
      const responseWeek = JSON.parse(responseConsultaWeek)
      let message = {
        recipient_type: "individual",
        type: "interactive",
        interactive: {
          type: "list",
          body: {
            text: "Qual será sua *data de chegada* aqui no parque?",
          },
          action: {
            button: "Escolha uma data",
            sections: [
              {
                title: "Durante a semana",
                rows: [],
              },
              {
                title: "Finais de semana",
                rows: [],
              },
            ]
          },
        },
      };
      const dataIXC = [];
  
      let count = 1;
      const responseObj = Object.keys(responseWeek)
  
      for (let item = 0; item < responseObj.length; item++) {
  
        if (
          responseWeek[responseObj[item]]["Dia Semana"] != 6 &&
          responseWeek[responseObj[item]]["Dia Semana"] != 0 &&
          responseWeek[responseObj[item]]['Disponibilidade'] == true
        ) {
          // Mensagem Dinamica
          message.interactive.action.sections[0].rows.push({
            id: `ID 1.${count++}`,
            title: responseWeek[responseObj[item]]['Title'],
            description: `${formataDia(responseWeek[responseObj[item]]["Dia Semana"])}`,
          });
          dataIXC.push({
            datas: responseWeek[responseObj[item]]['Title'],
            dataAgenda: responseWeek[responseObj[item]]['Data']
          })
  
          if (message.interactive.action.sections[0].rows.length >= 4) break
        }
  
      }
  
  
      count = 1
      for (let item = 0; item < responseObj.length; item++) {
        // Mensagem Final de Semana
        if (responseWeek[responseObj[item]]["Dia Semana"] == 6 && responseWeek[responseObj[item]]['Disponibilidade'] == true) {
          message.interactive.action.sections[1].rows.push({
            id: `ID 2.${count}`,
            title: responseWeek[responseObj[item]]['Title'],
            description: `${formataDia(responseWeek[responseObj[item]]["Dia Semana"])}`,
          });
          dataIXC.push({
            datas: responseWeek[responseObj[item]]['Title'],
            dataAgenda: responseWeek[responseObj[item]]['Data']
          })
          count++;
          if (message.interactive.action.sections[1].rows.length >= 4) break
        }
      }
      return {
        message,
        dataIXC
      }
    } catch (err) {
      return err.message
    }
  }
  function formataDia(dia) {
    if (dia == 1) return (dia = "Segunda-feira");
    if (dia == 2) return (dia = "Terça-feira");
    if (dia == 3) return (dia = "Quarta-feira");
    if (dia == 4) return (dia = "Quinta-feira");
    if (dia == 5) return (dia = "Sexta-feira");
    if (dia == 6) return (dia = "Sábado");
    if (dia == 0) return (dia = "Domingo");
  }
  

  
  console.log(run({
    "01-03": {
        "Disponibilidade": false,
        "Data": "2024-03-01",
        "Dia Semana": 4,
        "Title": "01/03"
    },
    "02-03": {
        "Disponibilidade": false,
        "Data": "2024-03-02",
        "Dia Semana": 5,
        "Title": "02/03"
    },
    "03-03": {
        "Disponibilidade": false,
        "Data": "2024-03-03",
        "Dia Semana": 6,
        "Title": "03/03"
    },
    "04-03": {
        "Disponibilidade": false,
        "Data": "2024-03-04",
        "Dia Semana": 0,
        "Title": "04/03"
    },
    "05-03": {
        "Disponibilidade": false,
        "Data": "2024-03-05",
        "Dia Semana": 1,
        "Title": "05/03"
    },
    "06-03": {
        "Disponibilidade": false,
        "Data": "2024-03-06",
        "Dia Semana": 2,
        "Title": "06/03"
    },
    "07-03": {
        "Disponibilidade": false,
        "Data": "2024-03-07",
        "Dia Semana": 3,
        "Title": "07/03"
    },
    "08-03": {
        "Disponibilidade": false,
        "Data": "2024-03-08",
        "Dia Semana": 4,
        "Title": "08/03"
    },
    "09-03": {
        "Disponibilidade": false,
        "Data": "2024-03-09",
        "Dia Semana": 5,
        "Title": "09/03"
    },
    "10-03": {
        "Disponibilidade": false,
        "Data": "2024-03-10",
        "Dia Semana": 6,
        "Title": "10/03"
    },
    "11-03": {
        "Disponibilidade": false,
        "Data": "2024-03-11",
        "Dia Semana": 0,
        "Title": "11/03"
    },
    "12-03": {
        "Disponibilidade": false,
        "Data": "2024-03-12",
        "Dia Semana": 1,
        "Title": "12/03"
    },
    "13-03": {
        "Disponibilidade": false,
        "Data": "2024-03-13",
        "Dia Semana": 2,
        "Title": "13/03"
    },
    "14-03": {
        "Disponibilidade": false,
        "Data": "2024-03-14",
        "Dia Semana": 3,
        "Title": "14/03"
    },
    "15-03": {
        "Disponibilidade": false,
        "Data": "2024-03-15",
        "Dia Semana": 4,
        "Title": "15/03"
    },
    "16-03": {
        "Disponibilidade": false,
        "Data": "2024-03-16",
        "Dia Semana": 5,
        "Title": "16/03"
    },
    "17-03": {
        "Disponibilidade": false,
        "Data": "2024-03-17",
        "Dia Semana": 6,
        "Title": "17/03"
    },
    "18-03": {
        "Disponibilidade": false,
        "Data": "2024-03-18",
        "Dia Semana": 0,
        "Title": "18/03"
    },
    "19-03": {
        "Disponibilidade": false,
        "Data": "2024-03-19",
        "Dia Semana": 1,
        "Title": "19/03"
    },
    "20-03": {
        "Disponibilidade": false,
        "Data": "2024-03-20",
        "Dia Semana": 2,
        "Title": "20/03"
    },
    "21-03": {
        "Disponibilidade": true,
        "Data": "2024-03-21",
        "Dia Semana": 3,
        "Title": "21/03"
    },
    "22-03": {
        "Disponibilidade": true,
        "Data": "2024-03-22",
        "Dia Semana": 4,
        "Title": "22/03"
    },
    "23-03": {
        "Disponibilidade": true,
        "Data": "2024-03-23",
        "Dia Semana": 5,
        "Title": "23/03"
    },
    "24-03": {
        "Disponibilidade": true,
        "Data": "2024-03-24",
        "Dia Semana": 6,
        "Title": "24/03"
    },
    "25-03": {
        "Disponibilidade": true,
        "Data": "2024-03-25",
        "Dia Semana": 0,
        "Title": "25/03"
    },
    "26-03": {
        "Disponibilidade": true,
        "Data": "2024-03-26",
        "Dia Semana": 1,
        "Title": "26/03"
    },
    "27-03": {
        "Disponibilidade": false,
        "Data": "2024-03-27",
        "Dia Semana": 2,
        "Title": "27/03"
    },
    "28-03": {
        "Disponibilidade": true,
        "Data": "2024-03-28",
        "Dia Semana": 3,
        "Title": "28/03"
    },
    "29-03": {
        "Disponibilidade": true,
        "Data": "2024-03-29",
        "Dia Semana": 4,
        "Title": "29/03"
    },
    "30-03": {
        "Disponibilidade": true,
        "Data": "2024-03-30",
        "Dia Semana": 5,
        "Title": "30/03"
    },
    "31-03": {
        "Disponibilidade": true,
        "Data": "2024-03-31",
        "Dia Semana": 6,
        "Title": "31/03"
    },
    "01-04": {
        "Disponibilidade": true,
        "Data": "2024-04-01",
        "Dia Semana": 0,
        "Title": "01/04"
    },
    "04-04": {
        "Disponibilidade": true,
        "Data": "2024-04-04",
        "Dia Semana": 3,
        "Title": "04/04"
    },
    "05-04": {
        "Disponibilidade": true,
        "Data": "2024-04-05",
        "Dia Semana": 4,
        "Title": "05/04"
    },
    "06-04": {
        "Disponibilidade": true,
        "Data": "2024-04-06",
        "Dia Semana": 5,
        "Title": "06/04"
    },
    "07-04": {
        "Disponibilidade": true,
        "Data": "2024-04-07",
        "Dia Semana": 6,
        "Title": "07/04"
    },
    "08-04": {
        "Disponibilidade": true,
        "Data": "2024-04-08",
        "Dia Semana": 0,
        "Title": "08/04"
    },
    "11-04": {
        "Disponibilidade": true,
        "Data": "2024-04-11",
        "Dia Semana": 3,
        "Title": "11/04"
    },
    "12-04": {
        "Disponibilidade": true,
        "Data": "2024-04-12",
        "Dia Semana": 4,
        "Title": "12/04"
    },
    "13-04": {
        "Disponibilidade": true,
        "Data": "2024-04-13",
        "Dia Semana": 5,
        "Title": "13/04"
    },
    "14-04": {
        "Disponibilidade": true,
        "Data": "2024-04-14",
        "Dia Semana": 6,
        "Title": "14/04"
    },
    "15-04": {
        "Disponibilidade": true,
        "Data": "2024-04-15",
        "Dia Semana": 0,
        "Title": "15/04"
    },
    "18-04": {
        "Disponibilidade": true,
        "Data": "2024-04-18",
        "Dia Semana": 3,
        "Title": "18/04"
    },
    "19-04": {
        "Disponibilidade": true,
        "Data": "2024-04-19",
        "Dia Semana": 4,
        "Title": "19/04"
    },
    "20-04": {
        "Disponibilidade": true,
        "Data": "2024-04-20",
        "Dia Semana": 5,
        "Title": "20/04"
    },
    "21-04": {
        "Disponibilidade": true,
        "Data": "2024-04-21",
        "Dia Semana": 6,
        "Title": "21/04"
    },
    "22-04": {
        "Disponibilidade": true,
        "Data": "2024-04-22",
        "Dia Semana": 0,
        "Title": "22/04"
    },
    "25-04": {
        "Disponibilidade": true,
        "Data": "2024-04-25",
        "Dia Semana": 3,
        "Title": "25/04"
    },
    "26-04": {
        "Disponibilidade": true,
        "Data": "2024-04-26",
        "Dia Semana": 4,
        "Title": "26/04"
    },
    "27-04": {
        "Disponibilidade": true,
        "Data": "2024-04-27",
        "Dia Semana": 5,
        "Title": "27/04"
    },
    "28-04": {
        "Disponibilidade": true,
        "Data": "2024-04-28",
        "Dia Semana": 6,
        "Title": "28/04"
    },
    "29-04": {
        "Disponibilidade": true,
        "Data": "2024-04-29",
        "Dia Semana": 0,
        "Title": "29/04"
    }
}));